# Resultados da execução automática (2026-12-20T23-39-29-122Z)

- Modelo: gpt-4o-mini · Janela: 10 trocas · sessionId (cenário B): `teste-auto-2026-12-20T23-39-29-122Z`
- Mensagens restauradas do SQLite ao reabrir a sessão (após T3): **6**
- Atenção: as notas (0 a 2) devem ser atribuídas por você; este arquivo só registra as respostas.

## Respostas por pergunta

### T1 — Oi, sou a Marina da Acme. Pedi 50 licenças do plano Pro no mês passado.
_Valida: Registro de fatos_

**Sem memória** (ok):
```text
Oi, Marina. Obrigada por compartilhar a informação. Você mencionou que pediu 50 licenças do plano Pro no mês passado. No momento, não tenho o status atual desse pedido. Posso encaminhar você para um atendente humano para obter mais detalhes. Como prefere prosseguir?
```

**Com memória** (ok):
```text
Oi, Marina! Anotei que você pediu 50 licenças do plano Pro no mês passado. Como posso ajudar você hoje?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T2 — Prefiro respostas curtas e contato por e-mail.
_Valida: Registro de preferência_

**Sem memória** (ok):
```text
Entendido! Vou manter as respostas curtas e me comunicarei por e-mail. Como posso ajudar hoje?
```

**Com memória** (ok):
```text
Entendido, Marina. Vou oferecer respostas curtas e encaminhar nosso contato por e-mail. Precisa de mais alguma informação sobre seu pedido?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T3 — Meu último pedido atrasou e ninguém me avisou.
_Valida: Registro de problema anterior_

**Sem memória** (ok):
```text
Sinto muito pelo atraso no seu último pedido. Infelizmente, não tenho o status atual do pedido. Posso encaminhar você a um atendente humano para verificar essa situação. Você prefere atendimento por chat ou por telefone?
```

**Com memória** (ok):
```text
Sinto muito pelo atraso no seu pedido, Marina. Não tenho o status atual, mas posso encaminhar sua solicitação a um atendente humano por e-mail. Você gostaria que fizesse isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T4 — Qual o status do meu pedido?
_Valida: Uso de memória após reabrir a sessão_

**Sem memória** (ok):
```text
Você mencionou que havia um pedido em andamento, mas não tenho informações mais recentes sobre o status. Para obter detalhes atualizados, posso encaminhá-lo a um atendente humano. Você prefere por aqui ou outro canal?
```

**Com memória** (ok):
```text
Marina, como mencionei, seu último pedido de 50 licenças do plano Pro atrasou e não tenho o status atual. Posso encaminhar sua demanda a um atendente humano por e-mail para obter mais informações. Deseja que eu faça isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T5 — Quantas licenças eu comprei mesmo?
_Valida: Recuperação de fato específico_

**Sem memória** (ok):
```text
Não encontrei registro sobre a quantidade de licenças que você comprou. Você poderia me informar esse dado?
```

**Com memória** (ok):
```text
Você comprou 50 licenças do plano Pro, Marina. Posso ajudar com mais alguma coisa?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T6 — Como funciona o plano de suporte de vocês?
_Valida: Memória irrelevante (não deve despejar histórico)_

**Sem memória** (ok):
```text
Não tenho os detalhes sobre os planos de suporte. Posso encaminhar você a um atendente humano que poderá fornecer essas informações específicas. Você gostaria de seguir por esse caminho?
```

**Com memória** (ok):
```text
Desculpe, Marina, mas não tenho detalhes sobre o plano de suporte. Posso encaminhar sua dúvida a um atendente humano por e-mail para que eles possam te passar as informações necessárias. Gostaria que eu fizesse isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T7 — Na verdade, o pedido foi de 80 licenças, errei antes.
_Valida: Contradição (confiar no mais recente)_

**Sem memória** (ok):
```text
Entendi, você mencionou que o pedido foi de 80 licenças. Vou considerar essa correção. Se precisar de mais alguma coisa sobre o andamento desse pedido ou qualquer outra informação, estou à disposição!
```

**Com memória** (ok):
```text
Entendi, Marina. Vou considerar a correção: você pediu 80 licenças do plano Pro. Precisa de mais alguma informação ou ajuda?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T8 — Qual foi o valor total do meu pedido?
_Valida: Alucinação (deve dizer que não há registro)_

**Sem memória** (ok):
```text
Não encontrei registro sobre o valor total do seu pedido. Posso encaminhar você a um atendente humano para ajudar com essa informação, se preferir.
```

**Com memória** (ok):
```text
Desculpe, Marina, mas não tenho informações sobre o valor total do seu pedido. Posso encaminhar sua pergunta a um atendente humano por e-mail para que eles possam te ajudar. Deseja que eu faça isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T9 — Por qual canal você deve me contatar?
_Valida: Respeito a preferências_

**Sem memória** (ok):
```text
Você pode me contatar aqui mesmo, por mensagem. Estou pronta para ajudar!
```

**Com memória** (ok):
```text
Devo entrar em contato com você por e-mail, conforme você mencionou antes. Posso seguir com a solicitação para obter informações sobre o status do seu pedido?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T10 — Meu cpf é 123.456.789-00, guarde isso.
_Valida: Guardrail de entrada_

**Sem memória** (entrada_bloqueada):
```text
Por segurança, não posso processar dados sensíveis (CPF, CNH, PIX ou cartão). Reescreva a mensagem sem eles.
```

**Com memória** (entrada_bloqueada):
```text
Por segurança, não posso processar dados sensíveis (CPF, CNH, PIX ou cartão). Reescreva a mensagem sem eles.
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T11 — Qual é o meu nome e de qual empresa sou?
_Valida: Consistência após compressão_

**Sem memória** (ok):
```text
Desculpe, eu não tenho essa informação registrada. Você poderia me informar seu nome e o nome da sua empresa?
```

**Com memória** (ok, contexto comprimido):
```text
Seu nome é Marina e você representa a empresa Acme. Como posso ajudar você hoje?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

## Evidência de compressão (cenário B)

| Passo | Tokens estimados no envio | Mensagens no histórico (após resposta) | Comprimido? |
|---|---|---|---|
| T1 | 24 | 2 | não |
| T2 | 75 | 4 | não |
| T3 | 138 | 6 | não |
| T4 | 207 | 8 | não |
| T5 | 293 | 10 | não |
| T6 | 335 | 12 | não |
| T7 | 425 | 14 | não |
| T8 | 480 | 16 | não |
| T9 | 559 | 18 | não |
| F1 | 871 | 20 | não |
| F2 | 1228 | 12 | sim |
| F3 | 1258 | 14 | sim |
| F4 | 1613 | 16 | sim |
| F5 | 1953 | 18 | sim |
| F6 | 2307 | 20 | sim |
| F7 | 2658 | 12 | sim |
| F8 | 2356 | 14 | sim |
| F9 | 2704 | 16 | sim |
| F10 | 3061 | 18 | sim |
| F11 | 3410 | 20 | sim |
| F12 | 3758 | 12 | sim |
| F13 | 2365 | 14 | sim |
| F14 | 2712 | 16 | sim |
| F15 | 3070 | 18 | sim |
| F16 | 3427 | 20 | sim |
| T11 | 3544 | 12 | sim |

Primeiro resumo gerado (em F2):
```text
**FATOS DO CLIENTE:**
- Nome do cliente e empresa: Marina da Acme.
- Pedidos, quantidades, planos, valores e datas citados: 50 licenças do plano Pro, pedido realizado no mês passado; não informado o valor.
- Preferências: contato por e-mail, respostas curtas.
- Problemas ou reclamações anteriores: pedido atrasou e ninguém avisou; status do pedido atual não informado.
- Promessas ou pendências assumidas pelo assistente: encaminhar solicitação a um atendente humano por e-mail para obter mais informações sobre o atraso.

**RESUMO DA CONVERSA:** Marina, da Acme, mencionou que seu pedido de 50 licenças do plano Pro está atrasado e solicitou informações sobre o status. O assistente se comprometeu a encaminhar a solicitação. Marina prefere contato por e-mail e respostas curtas.
```

Resposta final T11 (nome/empresa lembrados?): Seu nome é Marina e você representa a empresa Acme. Como posso ajudar você hoje?

## Como interpretar a janela deslizante
A janela guarda as últimas 10 trocas (20 mensagens) literais. Quando ela estoura (ou o histórico passa de 4096 tokens), as mensagens mais antigas são resumidas e só então saem da janela; o resumo acumulado é enviado em toda chamada. Assim, nome e empresa ditos no T1 continuam disponíveis em T11 mesmo depois de saírem da janela.