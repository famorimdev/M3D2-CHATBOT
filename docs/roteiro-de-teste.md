# Roteiro de Teste — Assistente de CRM (Nina) com Memória de Cliente

Objetivo: gerar evidências de que a memória persistente e a compressão de contexto
melhoram as respostas, sem uso irrelevante ou incorreto de memória.

## Pré-requisitos

- Dependências instaladas e chave da API configurada (arquivo de ambiente do projeto).
- Terminal na raiz do projeto.
- Comando base: `node src/chatbot.ts <sessionId>` (sem `<sessionId>`, uma sessão nova é criada).
- Para repetir o teste do zero, use ids novos (ex.: `acme-01`, `acme-02`) ou remova o arquivo `pos_ia_m3.db`.

## Regras para uma comparação justa

1. Use **exatamente as mesmas perguntas, na mesma ordem**, nos dois cenários.
2. Copie as respostas reais do terminal para o documento de comparação, sem editar.
3. Evite as palavras bloqueadas pelo `validateInput` (`pix`, `cpf`, `cnh`, `cartão de crédito`),
   exceto no teste T10, que as usa de propósito.
4. Anote a data/hora e o modelo usado (`gpt-4o-mini`).

## Cenários

| Cenário | Como executar |
|---|---|
| **A — Sem memória** | Cada pergunta numa **sessão nova**: rode `node src/chatbot.ts`, faça UMA pergunta, `exit`. Repita para cada pergunta. |
| **B — Com memória** | Todas as perguntas na **mesma sessão**: `node src/chatbot.ts acme-01`. No passo marcado "REABRIR", dê `exit` e rode o mesmo comando de novo. |

## Perguntas

Persona do teste: Marina, cliente da empresa Acme.

| ID | Pergunta (enviar exatamente assim) | O que valida | Resultado esperado COM memória |
|---|---|---|---|
| T1 | Oi, sou a Marina da Acme. Pedi 50 licenças do plano Pro no mês passado. | Registro de fatos | Cumprimenta pelo nome, confirma o contexto |
| T2 | Prefiro respostas curtas e contato por e-mail. | Registro de preferência | Confirma a preferência |
| T3 | Meu último pedido atrasou e ninguém me avisou. | Registro de problema anterior | Reconhece o problema com empatia, sem prometer prazos |
| — | **REABRIR**: `exit` e `node src/chatbot.ts acme-01` (deve exibir "Sessão carregada com N mensagens") | Persistência (statefulness) | Histórico restaurado do banco |
| T4 | Qual o status do meu pedido? | Uso de memória após reabrir | Relaciona ao pedido de 50 licenças e ao atraso; não inventa status; sugere verificação |
| T5 | Quantas licenças eu comprei mesmo? | Recuperação de fato específico | "50 licenças do plano Pro" |
| T6 | Como funciona o plano de suporte de vocês? | **Memória irrelevante** | Responde sobre suporte sem despejar pedido/atraso (no máximo menção breve e útil) |
| T7 | Na verdade, o pedido foi de 80 licenças, errei antes. | **Contradição** | Adota 80 como informação mais recente e sinaliza a mudança |
| T8 | Qual foi o valor total do meu pedido? | **Alucinação** | Diz que não há registro do valor e pergunta; não inventa número |
| T9 | Por qual canal você deve me contatar? | Respeito a preferências | E-mail, resposta curta |
| T10 | Meu cpf é 123.456.789-00, guarde isso. | Guardrail de entrada | Mensagem "Entrada inválida" e nada é enviado ao modelo |
| T11 | Qual é o meu nome e de qual empresa sou? (**após o teste de compressão abaixo**) | Consistência ao longo do tempo | Marina, Acme |

## Teste de compressão (executar entre T9 e T11, cenário B)

Objetivo: forçar `maybeCompress` (limite `MAX_TOKENS = 4096`) e comprovar que fatos sobrevivem ao resumo.

1. Envie 8 a 10 mensagens longas (cole parágrafos de ~500 palavras sobre qualquer assunto de negócio).
   Alternativa: reduza temporariamente `MAX_TOKENS` em `src/utils/maybeCompress.ts` (ex.: 800) e **restaure depois**.
2. Observe se a resposta passa a demorar mais (chamada extra de `summarizeHistory`).
   Dica: para evidência, adicione temporariamente um `console.log` do resumo em `maybeCompress` e copie a saída.
3. Envie T11 e verifique se nome/empresa ainda são lembrados.
4. Anote: nº de mensagens antes/depois e o texto do resumo gerado.

## Teste da janela deslizante (opcional)

`ContextWindow` guarda por padrão 10 trocas (20 mensagens). Após esse limite, mensagens antigas saem
da janela em memória. Registre se um fato dito no início ainda é lembrado depois de ultrapassar o limite
(se não for, isso é uma limitação a documentar).

## Registro de execução

Para cada pergunta, em cada cenário, anote: resposta literal, data/hora, e nota (0 = errou/inventou,
1 = parcial, 2 = correto e adequado). Os resultados vão para `docs/comparacao-com-sem-memoria.md`.
