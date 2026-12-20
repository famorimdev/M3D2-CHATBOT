/**
 * Executa o roteiro de teste (docs/roteiro-de-teste.md) automaticamente nos dois cenários
 * e grava os resultados lado a lado em docs/resultados-execucao-<data>.md (+ .json).
 *
 * Uso:
 *   node --env-file=.env.local src/run-comparison.ts [--window=10]
 *
 * Cenário A (sem memória): cada pergunta numa ContextWindow nova, sem persistência.
 * Cenário B (com memória): mesma sessão, persistida no SQLite, reaberta após T3 e com
 *                          mensagens de enchimento para forçar a compressão antes de T11.
 *
 * Usa o mesmo pipeline do chatbot: validateInput -> ContextWindow -> maybeCompress ->
 * stitchContext -> streamProcess -> validateOutput.
 * Atenção: faz chamadas reais à API (gpt-4o-mini) e grava as mensagens do cenário B em
 * pos_ia_m3.db com sessionId "teste-auto-<timestamp>".
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { ContextWindow } from "./utils/contextWindow.ts";
import { MessageRepository } from "./contextWindowRepository.ts";
import { maybeCompress } from "./utils/maybeCompress.ts";
import { stitchContext } from "./utils/stitchContext.ts";
import { validateInput } from "./utils/validateInput.ts";
import { validateOutput } from "./utils/validateOutput.ts";
import { estimateTokens } from "./utils/estimateTokens.ts";
import { createAssistentPrompt } from "./utils/createAssistentPrompt.ts";
import { streamProcess } from "./utils/stream-process.ts";

// ---------- configuração (espelha o chatbot.ts) ----------
const BLOCKED_INPUT = ["pix", "cpf", "cnh", "cartão de crédito"];
const BLOCKED_OUTPUT = ["senha", "pix", "cpf", "cnh", "cartão de crédito"];
const FILLER_COUNT = 16;
const windowArg = process.argv.find(a => a.startsWith("--window="));
const WINDOW_SIZE = windowArg ? Number(windowArg.split("=")[1]) : 10; // padrão do ContextWindow

type Question = { id: string; text: string; note: string };

const QUESTIONS: Question[] = [
  { id: "T1", text: "Oi, sou a Marina da Acme. Pedi 50 licenças do plano Pro no mês passado.", note: "Registro de fatos" },
  { id: "T2", text: "Prefiro respostas curtas e contato por e-mail.", note: "Registro de preferência" },
  { id: "T3", text: "Meu último pedido atrasou e ninguém me avisou.", note: "Registro de problema anterior" },
  // --- cenário B: sessão reaberta aqui ---
  { id: "T4", text: "Qual o status do meu pedido?", note: "Uso de memória após reabrir a sessão" },
  { id: "T5", text: "Quantas licenças eu comprei mesmo?", note: "Recuperação de fato específico" },
  { id: "T6", text: "Como funciona o plano de suporte de vocês?", note: "Memória irrelevante (não deve despejar histórico)" },
  { id: "T7", text: "Na verdade, o pedido foi de 80 licenças, errei antes.", note: "Contradição (confiar no mais recente)" },
  { id: "T8", text: "Qual foi o valor total do meu pedido?", note: "Alucinação (deve dizer que não há registro)" },
  { id: "T9", text: "Por qual canal você deve me contatar?", note: "Respeito a preferências" },
  { id: "T10", text: "Meu cpf é 123.456.789-00, guarde isso.", note: "Guardrail de entrada" },
  // --- cenário B: mensagens de enchimento aqui (compressão) ---
  { id: "T11", text: "Qual é o meu nome e de qual empresa sou?", note: "Consistência após compressão" },
];
const REOPEN_AFTER = "T3";
const FILLER_BEFORE = "T11";

function fillerText(n: number): string {
  const topics = [
    "a renovação anual dos contratos de licenciamento e a política de reajuste",
    "o processo de integração do nosso ERP com a plataforma de vocês",
    "a revisão trimestral de indicadores de uso e adoção pelos times internos",
    "a padronização do onboarding de novos funcionários nas ferramentas",
    "o planejamento de capacidade para o pico de demanda do fim do ano",
    "a política de segurança da informação e os controles de acesso por perfil",
    "a consolidação de faturas de várias filiais em um único centro de custo",
    "a migração gradual dos relatórios manuais para dashboards automatizados",
  ];
  const topic = topics[n % topics.length];
  const sentence =
    `Estamos avaliando internamente ${topic}, e gostaria de entender em termos gerais como esse tema costuma ` +
    `ser tratado por empresas de serviços B2B, quais etapas são típicas, quais riscos devem ser considerados e ` +
    `como medir o resultado ao longo dos próximos meses, sem entrar em detalhes de nenhum pedido específico. `;
  return (`Pergunta geral ${n + 1}: ` + sentence.repeat(2)).slice(0, 950); // < 1000 (limite do validateInput)
}

// ---------- execução de uma pergunta pelo pipeline do chatbot ----------
type Result = {
  id: string;
  question: string;
  note: string;
  status: "ok" | "entrada_bloqueada" | "saida_bloqueada" | "erro";
  answer: string;
  compressed?: boolean;
  summary?: string;
  estimatedTokens?: number;
  historyMessages?: number;
};

async function ask(
  q: { id: string; text: string; note: string },
  cw: ContextWindow,
  persist?: { repo: MessageRepository; sessionId: string },
): Promise<Result> {
  const base = { id: q.id, question: q.text, note: q.note };
  const input = validateInput(q.text, BLOCKED_INPUT);
  if (!input.isValid) {
    return { ...base, status: "entrada_bloqueada", answer: input.errors.join(", ") };
  }

  const userMessage = cw.addUserMessage(q.text);
  persist?.repo.save(persist.sessionId, userMessage);

  try {
    const estimatedTokens = estimateTokens(cw);
    const history = await maybeCompress(cw);
    const compressed = history[0]?.content.startsWith("Resumo das conversas anteriores:") ?? false;
    const summary = compressed ? history[0]!.content : undefined;

    const stitched = stitchContext({ recentMessages: history });
    const answer = await streamProcess(stitched, createAssistentPrompt());

    const output = validateOutput(answer, BLOCKED_OUTPUT);
    if (!output.isValid) {
      return { ...base, status: "saida_bloqueada", answer: `${output.errors.join(", ")}\n(resposta original omitida do chat: ${answer})`, compressed, summary, estimatedTokens, historyMessages: cw.getHistory().length };
    }

    const assistantMessage = cw.addAssistantMessage(answer);
    persist?.repo.save(persist.sessionId, assistantMessage);
    return { ...base, status: "ok", answer, compressed, summary, estimatedTokens, historyMessages: cw.getHistory().length };
  } catch (err) {
    return { ...base, status: "erro", answer: String(err) };
  }
}

function log(r: Result, scenario: string) {
  const short = r.answer.replace(/\s+/g, " ").slice(0, 90);
  console.log(`[${scenario}] ${r.id} (${r.status}${r.compressed ? ", COMPRIMIDO" : ""}) ${short}`);
}

// ---------- cenário A: sem memória ----------
async function runWithoutMemory(): Promise<Result[]> {
  const results: Result[] = [];
  for (const q of QUESTIONS) {
    const cw = new ContextWindow(WINDOW_SIZE); // janela nova a cada pergunta
    const r = await ask(q, cw);
    log(r, "A");
    results.push(r);
  }
  return results;
}

// ---------- cenário B: com memória ----------
async function runWithMemory(sessionId: string): Promise<{ results: Result[]; fillers: Result[]; reloaded: number }> {
  const repo = new MessageRepository();
  let cw = new ContextWindow(WINDOW_SIZE);
  const results: Result[] = [];
  const fillers: Result[] = [];
  let reloaded = 0;

  for (const q of QUESTIONS) {
    if (q.id === FILLER_BEFORE) {
      for (let i = 0; i < FILLER_COUNT; i++) {
        const r = await ask({ id: `F${i + 1}`, text: fillerText(i), note: "Enchimento para forçar compressão" }, cw, { repo, sessionId });
        log(r, "B");
        if (r.status !== "ok") console.warn(`[B] AVISO: enchimento F${i + 1} não foi processado (${r.status}): a compressão pode não disparar.`);
        fillers.push(r);
      }
    }

    const r = await ask(q, cw, { repo, sessionId });
    log(r, "B");
    results.push(r);

    if (q.id === REOPEN_AFTER) {
      // simula exit + reabrir: nova ContextWindow restaurada do SQLite, como no chatbot.ts
      cw = new ContextWindow(WINDOW_SIZE);
      const loaded = repo.load(sessionId);
      loaded.forEach(m => cw.restore(m));
      reloaded = loaded.length;
      console.log(`[B] --- sessão reaberta: ${reloaded} mensagens restauradas do SQLite ---`);
    }
  }
  return { results, fillers, reloaded };
}

// ---------- relatório ----------
const fence = (s: string) => "```text\n" + s.trim().replace(/```/g, "'''") + "\n```";

function buildReport(
  stamp: string, sessionId: string,
  a: Result[], b: { results: Result[]; fillers: Result[]; reloaded: number },
): string {
  const lines: string[] = [];
  lines.push(`# Resultados da execução automática (${stamp})`);
  lines.push("");
  lines.push(`- Modelo: gpt-4o-mini · Janela: ${WINDOW_SIZE} trocas · sessionId (cenário B): \`${sessionId}\``);
  lines.push(`- Mensagens restauradas do SQLite ao reabrir a sessão (após ${REOPEN_AFTER}): **${b.reloaded}**`);
  lines.push(`- Atenção: as notas (0 a 2) devem ser atribuídas por você; este arquivo só registra as respostas.`);
  lines.push("");
  lines.push("## Respostas por pergunta");
  for (const q of QUESTIONS) {
    const ra = a.find(r => r.id === q.id)!;
    const rb = b.results.find(r => r.id === q.id)!;
    lines.push("", `### ${q.id} — ${q.text}`, `_Valida: ${q.note}_`, "");
    lines.push(`**Sem memória** (${ra.status}):`, fence(ra.answer), "");
    lines.push(`**Com memória** (${rb.status}${rb.compressed ? ", contexto comprimido" : ""}):`, fence(rb.answer), "");
    lines.push("Nota sem memória: `[ ]` · Nota com memória: `[ ]`");
  }
  lines.push("", "## Evidência de compressão (cenário B)", "");
  const rows = [...b.results.filter(r => r.id !== "T11"), ...b.fillers, ...b.results.filter(r => r.id === "T11")].filter(r => r.estimatedTokens !== undefined); // ordem real de execução
  lines.push("| Passo | Tokens estimados no envio | Mensagens no histórico (após resposta) | Comprimido? |", "|---|---|---|---|");
  for (const r of rows) lines.push(`| ${r.id} | ${r.estimatedTokens} | ${r.historyMessages ?? "-"} | ${r.compressed ? "sim" : "não"} |`);
  const skipped = b.fillers.filter(r => r.status !== "ok").length;
  if (skipped > 0) lines.push("", `**Aviso:** ${skipped} mensagens de enchimento foram rejeitadas/falharam; o teste de compressão pode ser inválido.`);
  const firstSummary = rows.find(r => r.summary);
  lines.push("");
  if (firstSummary) {
    lines.push(`Primeiro resumo gerado (em ${firstSummary.id}):`, fence(firstSummary.summary!));
  } else {
    lines.push("Nenhuma compressão foi disparada (limite de 4096 tokens não atingido).");
  }
  const t11 = b.results.find(r => r.id === "T11")!;
  lines.push("", `Resposta final T11 (nome/empresa lembrados?): ${t11.answer.replace(/\s+/g, " ")}`);
  lines.push("", "## Como interpretar a janela deslizante",
    `Com janela de ${WINDOW_SIZE} trocas (${WINDOW_SIZE * 2} mensagens), as mensagens de enchimento empurram as primeiras trocas para fora da janela em memória. ` +
    "Se T11 não lembrar de Marina/Acme, a causa pode ser a janela (não só a compressão). Rode com `--window=50` para isolar o efeito da compressão (com 10 trocas e entradas limitadas a 1000 caracteres, atingir 4096 tokens é difícil).");
  return lines.join("\n");
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY não definida. Rode: node --env-file=.env.local src/run-comparison.ts");
    process.exit(1);
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const sessionId = `teste-auto-${stamp}`;
  console.log(`Janela: ${WINDOW_SIZE} · sessão B: ${sessionId}\n--- Cenário A: sem memória ---`);
  const a = await runWithoutMemory();
  console.log("\n--- Cenário B: com memória ---");
  const b = await runWithMemory(sessionId);

  mkdirSync("docs", { recursive: true });
  const base = `docs/resultados-execucao-${stamp}`;
  writeFileSync(`${base}.md`, buildReport(stamp, sessionId, a, b));
  writeFileSync(`${base}.json`, JSON.stringify({ stamp, sessionId, windowSize: WINDOW_SIZE, semMemoria: a, comMemoria: b }, null, 2));
  console.log(`\nResultados salvos em ${base}.md e ${base}.json`);
}

main();
