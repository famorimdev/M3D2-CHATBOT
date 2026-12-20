import { openApi } from "../client/open-api.ts";
import type { Message } from "../types.ts";

export async function summarizeHistory(
  messages: Message[]
): Promise<string> {
  const systemPrompt = `
    Você resume conversas de atendimento a clientes (CRM B2B) para servirem de memória ao assistente.
    Analise o histórico e produza o resumo em DUAS partes, em português:

    FATOS DO CLIENTE (obrigatório, nunca omita, mesmo que a conversa tenha ficado longa e sobre outros assuntos):
    - Nome do cliente e empresa.
    - Pedidos, quantidades, planos, valores e datas citados (use sempre a informação mais recente se houve correção, indicando o que foi corrigido).
    - Preferências (canal de contato, formato, nível de detalhe).
    - Problemas ou reclamações anteriores e em que pé estão.
    - Promessas ou pendências assumidas pelo assistente.
    Copie os valores exatamente como ditos. Se algum item não foi mencionado, escreva "não informado". Nunca invente.

    RESUMO DA CONVERSA: um parágrafo curto com os demais tópicos discutidos.

    Os fatos do cliente têm prioridade sobre qualquer outro conteúdo, independentemente do tamanho das mensagens.
  `;
  
  const response = await openApi.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      ...messages
    ],
  });

  return response.choices[0].message?.content ?? "";
}
