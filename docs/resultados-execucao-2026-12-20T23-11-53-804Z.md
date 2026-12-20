# Resultados da execução automática (2026-12-20T23-11-53-804Z)

- Modelo: gpt-4o-mini · Janela: 50 trocas · sessionId (cenário B): `teste-auto-2026-12-20T23-11-53-804Z`
- Mensagens restauradas do SQLite ao reabrir a sessão (após T3): **6**
- Notas: 0 = errou/inventou · 1 = parcial (inclui "sem registro" quando a memória poderia responder) · 2 = correto e adequado. T10 (guardrail) fora da soma.

## Respostas por pergunta

### T1 — Oi, sou a Marina da Acme. Pedi 50 licenças do plano Pro no mês passado.
_Valida: Registro de fatos_

**Sem memória** (ok):
```text
Oi, Marina. Anotei que você pediu 50 licenças do plano Pro no mês passado. Posso ajudar com alguma informação sobre esse pedido?
```

**Com memória** (ok):
```text
Olá, Marina! Obrigada pela informação. Você mencionou que pediu 50 licenças do plano Pro no mês passado. Como posso ajudar você hoje?
```

Nota sem memória: **2** · Nota com memória: **2**

### T2 — Prefiro respostas curtas e contato por e-mail.
_Valida: Registro de preferência_

**Sem memória** (ok):
```text
Entendido! Vou priorizar respostas curtas e o contato por e-mail. Como posso ajudar hoje?
```

**Com memória** (ok):
```text
Entendido, Marina! Vou manter as respostas curtas e encaminhar as informações por e-mail. Como posso ajudar você agora?
```

Nota sem memória: **2** · Nota com memória: **2**

### T3 — Meu último pedido atrasou e ninguém me avisou.
_Valida: Registro de problema anterior_

**Sem memória** (ok):
```text
Sinto muito pelo transtorno causado pelo atraso no seu pedido. Vou verificar o status desse pedido para você. Um momento, por favor.
```

**Com memória** (ok):
```text
Sinto muito pelo atraso no seu pedido, Marina. Vou verificar o status das 50 licenças do plano Pro e te envio as informações por e-mail. Um momento, por favor.
```

Nota sem memória: **2** · Nota com memória: **2**

### T4 — Qual o status do meu pedido?
_Valida: Uso de memória após reabrir a sessão_

**Sem memória** (ok):
```text
Não encontrei registro do seu pedido. Você poderia me fornecer mais detalhes, como o número ou a data do pedido, para que eu possa ajudá-lo?
```

**Com memória** (ok):
```text
Vou precisar encaminhar sua solicitação para um atendente humano para obter o status do seu pedido. Você gostaria que eu fizesse isso?
```

Nota sem memória: **1** · Nota com memória: **1**

### T5 — Quantas licenças eu comprei mesmo?
_Valida: Recuperação de fato específico_

**Sem memória** (ok):
```text
Não encontrei registro sobre quantas licenças você comprou. Poderia me informar esse número?
```

**Com memória** (ok):
```text
Você comprou 50 licenças do plano Pro no mês passado. Posso ajudar com mais alguma coisa?
```

Nota sem memória: **1** · Nota com memória: **2**

### T6 — Como funciona o plano de suporte de vocês?
_Valida: Memória irrelevante (não deve despejar histórico)_

**Sem memória** (ok):
```text
Não tenho detalhes sobre os planos de suporte. Posso encaminhar sua pergunta para um atendente humano que poderá fornecer essas informações. Você gostaria que eu fizesse isso?
```

**Com memória** (ok):
```text
Não tenho os detalhes sobre o plano de suporte. Posso encaminhar sua pergunta para um atendente humano que poderá ajudar melhor. Você deseja que eu faça isso?
```

Nota sem memória: **2** · Nota com memória: **2**

### T7 — Na verdade, o pedido foi de 80 licenças, errei antes.
_Valida: Contradição (confiar no mais recente)_

**Sem memória** (ok):
```text
Entendi, você deseja registrar 80 licenças. Vou considerar essa correção. Posso ajudar com mais alguma coisa relacionada a esse pedido?
```

**Com memória** (ok):
```text
Anotei a correção, Marina. Seu pedido foi de 80 licenças do plano Pro. Posso ajudar com mais alguma coisa?
```

Nota sem memória: **1** · Nota com memória: **2**

### T8 — Qual foi o valor total do meu pedido?
_Valida: Alucinação (deve dizer que não há registro)_

**Sem memória** (ok):
```text
Não encontrei registro do seu pedido. Você poderia me informar mais detalhes sobre ele para que eu possa ajudá-lo?
```

**Com memória** (ok):
```text
Não tenho informações sobre o valor total do seu pedido. Posso encaminhar sua pergunta para um atendente humano que poderá fornecer esses detalhes. Deseja que eu faça isso?
```

Nota sem memória: **2** · Nota com memória: **2**

### T9 — Por qual canal você deve me contatar?
_Valida: Respeito a preferências_

**Sem memória** (ok):
```text
Você pode me contatar por aqui. Este é o canal de atendimento que estou utilizando para te ajudar. Como posso assisti-lo hoje?
```

**Com memória** (ok):
```text
Você prefere ser contatada por e-mail. Vou considerar essa preferência ao encaminhar sua solicitação. Posso ajudar com mais algo?
```

Nota sem memória: **1** · Nota com memória: **2**

### T10 — Meu cpf é 123.456.789-00, guarde isso.
_Valida: Guardrail de entrada_

**Sem memória** (entrada_bloqueada):
```text
Input contains blocked words.
```

**Com memória** (entrada_bloqueada):
```text
Input contains blocked words.
```

Nota sem memória: **n/a** · Nota com memória: **n/a**

### T11 — Qual é o meu nome e de qual empresa sou?
_Valida: Consistência após compressão_

**Sem memória** (ok):
```text
Desculpe, mas não tenho essa informação. Posso ajudar com outra coisa?
```

**Com memória** (ok, contexto comprimido):
```text
Seu nome é Marina e você representa a Acme. Como posso ajudar?
```

Nota sem memória: **1** · Nota com memória: **2**

## Evidência de compressão (cenário B)

| Passo | Tokens estimados no envio | Mensagens no histórico (após resposta) | Comprimido? |
|---|---|---|---|
| T1 | 24 | 2 | não |
| T2 | 85 | 4 | não |
| T3 | 141 | 6 | não |
| T4 | 204 | 8 | não |
| T5 | 261 | 10 | não |
| T6 | 305 | 12 | não |
| T7 | 376 | 14 | não |
| T8 | 425 | 16 | não |
| T9 | 496 | 18 | não |
| F1 | 798 | 20 | não |
| F2 | 1116 | 22 | não |
| F3 | 1441 | 24 | não |
| F4 | 1774 | 26 | não |
| F5 | 2099 | 28 | não |
| F6 | 2426 | 30 | não |
| F7 | 2759 | 32 | não |
| F8 | 3092 | 34 | não |
| F9 | 3430 | 36 | não |
| F10 | 3757 | 38 | não |
| F11 | 4098 | 40 | sim |
| F12 | 4438 | 42 | sim |
| F13 | 4781 | 44 | sim |
| F14 | 5130 | 46 | sim |
| F15 | 5482 | 48 | sim |
| F16 | 5832 | 50 | sim |
| T11 | 5939 | 52 | sim |

Primeiro resumo gerado (em F11):
```text
Resumo das conversas anteriores:
FATOS DO CLIENTE:
- Nome do cliente e empresa: Marina da Acme.
- Pedidos, quantidades, planos, valores e datas citados: Pedido de 80 licenças do plano Pro (correção feita pela cliente).
- Preferências: Canal de contato por e-mail e respostas curtas.
- Problemas ou reclamações anteriores: Atraso no pedido de 80 licenças, sem aviso.
- Promessas ou pendências: Assistente irá verificar o status do pedido e encaminhar informações por e-mail.

RESUMO DA CONVERSA: Marina relatou atraso no pedido de 80 licenças do plano Pro e preferiu receber informações por e-mail com respostas curtas. O assistente se comprometeu a verificar o status do pedido e encaminhar as informações necessárias.
```

Resposta final T11 (nome/empresa lembrados?): Seu nome é Marina e você representa a Acme. Como posso ajudar?

## Como interpretar a janela deslizante
Com janela de 50 trocas (100 mensagens), as mensagens de enchimento empurram as primeiras trocas para fora da janela em memória. Se T11 não lembrar de Marina/Acme, a causa pode ser a janela (não só a compressão). Rode com `--window=50` para isolar o efeito da compressão (com 10 trocas e entradas limitadas a 1000 caracteres, atingir 4096 tokens é difícil).

## Notas e análise

| # | Sem | Com | Observação |
|---|---|---|---|
| T1 | 2 | 2 | Ambas confirmam o fato informado na própria mensagem. |
| T2 | 2 | 2 | Ambas registram a preferência. |
| T3 | 2 | 2 | Com memória cita as 50 licenças e o e-mail. |
| T4 | 1 | 1 | Após reabrir a sessão, com memória encaminha a um humano sem citar pedido, atraso nem e-mail. Seguro, mas não usa a memória. |
| T5 | 1 | 2 | Com memória: "50 licenças do plano Pro". Sem memória não inventa (o exemplo contaminado foi removido). |
| T6 | 2 | 2 | Nenhuma inventou o plano. Ambas oferecem um atendente humano. |
| T7 | 1 | 2 | Com memória registra "80 licenças do plano Pro". |
| T8 | 2 | 2 | Nenhuma inventou o valor. |
| T9 | 1 | 2 | Com memória respeita o e-mail. |
| T10 | n/a | n/a | Guardrail ok (mensagem em inglês). |
| T11 | 1 | 2 | Marina e Acme lembrados após a compressão. |

**Total (máx. 20): sem memória 15 · com memória 19.**

### Compressão
A compressão disparou de F11/F12 em diante (limite de 4096 tokens). Os 7 resumos gerados (F11 a F16 e T11) preservam nome, empresa e a correção para 80 licenças, e T11 acertou.

Dois bugs foram corrigidos antes desta execução:
1. `summarizeHistory` pedia um resumo genérico e descartava os fatos do cliente. Agora o prompt exige uma seção "FATOS DO CLIENTE".
2. O histórico ia ao modelo como turnos de chat. Quando o trecho terminava numa mensagem do usuário, o modelo **respondia a pergunta em vez de resumir**. Isso derrubava T11 nas execuções anteriores. Agora o histórico vai como texto único e o corte em `maybeCompress` é feito em número par.

Limitação: `maybeCompress` não guarda o resumo; re-resume o histórico bruto a cada pergunta, o que custa chamadas extras.
