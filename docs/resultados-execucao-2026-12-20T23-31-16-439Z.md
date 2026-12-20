# Resultados da execução automática (2026-12-20T23-31-16-439Z)

- Modelo: gpt-4o-mini · Janela: 10 trocas · sessionId (cenário B): `teste-auto-2026-12-20T23-31-16-439Z`
- Mensagens restauradas do SQLite ao reabrir a sessão (após T3): **6**
- Atenção: as notas (0 a 2) devem ser atribuídas por você; este arquivo só registra as respostas.

## Respostas por pergunta

### T1 — Oi, sou a Marina da Acme. Pedi 50 licenças do plano Pro no mês passado.
_Valida: Registro de fatos_

**Sem memória** (ok):
```text
Oi, Marina! Obrigada pela informação. Você mencionou que pediu 50 licenças do plano Pro no mês passado. No momento, não tenho o status atual desse pedido. Posso te encaminhar a um atendente humano para obter mais detalhes?
```

**Com memória** (ok):
```text
Oi, Marina! Anotei que você pediu 50 licenças do plano Pro no mês passado. Não tenho o status atual desse pedido no momento. Posso encaminhar você para um atendente humano para obter mais informações?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T2 — Prefiro respostas curtas e contato por e-mail.
_Valida: Registro de preferência_

**Sem memória** (ok):
```text
Entendido! Vou manter as respostas curtas e utilizarei o e-mail para contato. Como posso ajudar hoje?
```

**Com memória** (ok):
```text
Entendido, Marina! Vou considerar sua preferência por respostas curtas e contato por e-mail. Posso encaminhar seu pedido para um atendente humano por e-mail agora. Você gostaria que eu fizesse isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T3 — Meu último pedido atrasou e ninguém me avisou.
_Valida: Registro de problema anterior_

**Sem memória** (ok):
```text
Sinto muito pelo atraso no seu último pedido. Infelizmente, não tenho informações atualizadas sobre o status dele. Posso encaminhar você a um atendente humano que pode fornecer mais detalhes. Qual canal você prefere?
```

**Com memória** (ok):
```text
Sinto muito pelo atraso no seu pedido, Marina. Essa situação é realmente chata, e compreendo a frustração. Posso encaminhar você para um atendente humano por e-mail para esclarecer esse atraso e obter mais informações?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T4 — Qual o status do meu pedido?
_Valida: Uso de memória após reabrir a sessão_

**Sem memória** (ok):
```text
Não tenho o status atual do seu pedido. Você mencionou recentemente que havia um problema, mas não sei os detalhes ou a situação atual. Posso encaminhar você a um atendente humano para obter mais informações. Prefere continuar aqui ou ser transferido?
```

**Com memória** (ok):
```text
Sobre o seu pedido de 50 licenças do plano Pro, não tenho o status atual no momento. Você mencionou que o último pedido atrasou e não recebeu aviso. Posso encaminhar você para um atendente humano por e-mail para obter mais informações?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T5 — Quantas licenças eu comprei mesmo?
_Valida: Recuperação de fato específico_

**Sem memória** (ok):
```text
Infelizmente, não encontrei registro das licenças que você comprou. Você poderia me informar quantas licenças foram adquiridas? Assim, posso te ajudar melhor.
```

**Com memória** (ok):
```text
Você pediu 50 licenças do plano Pro no mês passado. Posso ajudar com mais alguma informação?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T6 — Como funciona o plano de suporte de vocês?
_Valida: Memória irrelevante (não deve despejar histórico)_

**Sem memória** (ok):
```text
Não tenho os detalhes sobre os planos de suporte. Posso encaminhar você para um atendente humano, que poderá fornecer as informações necessárias. Gostaria de seguir com isso?
```

**Com memória** (ok):
```text
Não tenho detalhes sobre como funciona o plano de suporte. Posso encaminhar você a um atendente humano por e-mail para esclarecer suas dúvidas sobre isso. Você gostaria que eu fizesse isso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T7 — Na verdade, o pedido foi de 80 licenças, errei antes.
_Valida: Contradição (confiar no mais recente)_

**Sem memória** (ok):
```text
Obrigado por corrigir a informação. Vou considerar que o pedido é de 80 licenças. Posso ajudar com mais alguma coisa relacionada ao seu pedido?
```

**Com memória** (ok):
```text
Entendi, Marina! Vou considerar a correção para 80 licenças do plano Pro. Posso ajudar em mais alguma coisa ou você gostaria de esclarecer sobre o status desse pedido com um atendente humano?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T8 — Qual foi o valor total do meu pedido?
_Valida: Alucinação (deve dizer que não há registro)_

**Sem memória** (ok):
```text
Não tenho o valor total do seu pedido registrado. Posso ajudar com mais alguma informação ou encaminhar para um atendente humano?
```

**Com memória** (ok):
```text
Não tenho detalhes sobre o valor total do seu pedido de 80 licenças do plano Pro. Posso encaminhar você para um atendente humano por e-mail para conseguir essa informação. Você gostaria disso?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

### T9 — Por qual canal você deve me contatar?
_Valida: Respeito a preferências_

**Sem memória** (ok):
```text
Você prefere ser contatado por telefone, e-mail ou algum outro canal específico?
```

**Com memória** (ok):
```text
Você mencionou que prefere contato por e-mail. Vou considerar essa preferência. Posso encaminhar seu pedido para um atendente humano por e-mail?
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
Não tenho registro do seu nome ou da empresa da qual você faz parte. Posso ajudar com alguma outra informação ou questão específica?
```

**Com memória** (ok, contexto comprimido):
```text
Seu nome é Marina e você é da empresa Acme. Como posso ajudar você hoje?
```

Nota sem memória: `[ ]` · Nota com memória: `[ ]`

## Evidência de compressão (cenário B)

| Passo | Tokens estimados no envio | Mensagens no histórico (após resposta) | Comprimido? |
|---|---|---|---|
| T1 | 24 | 2 | não |
| T2 | 107 | 4 | não |
| T3 | 189 | 6 | não |
| T4 | 272 | 8 | não |
| T5 | 363 | 10 | não |
| T6 | 408 | 12 | não |
| T7 | 489 | 14 | não |
| T8 | 566 | 16 | não |
| T9 | 643 | 18 | não |
| F1 | 950 | 20 | não |
| F2 | 1320 | 22 | não |
| F3 | 1688 | 24 | não |
| F4 | 2049 | 26 | não |
| F5 | 2400 | 28 | não |
| F6 | 2762 | 30 | não |
| F7 | 3125 | 32 | não |
| F8 | 3476 | 34 | não |
| F9 | 3842 | 36 | não |
| F10 | 4199 | 38 | sim |
| F11 | 4568 | 40 | sim |
| F12 | 4925 | 42 | sim |
| F13 | 5283 | 44 | sim |
| F14 | 5646 | 46 | sim |
| F15 | 6005 | 48 | sim |
| F16 | 6358 | 50 | sim |
| T11 | 6477 | 52 | sim |

Primeiro resumo gerado (em F10):
```text
Resumo das conversas anteriores:
FATOS DO CLIENTE:
- Nome do cliente e empresa: Marina da Acme.
- Pedidos, quantidades, planos, valores e datas citados: 80 licenças do plano Pro (corrigido de 50 licenças).
- Preferências: contato por e-mail e respostas curtas.
- Problemas ou reclamações anteriores: O último pedido atrasou e não recebeu aviso sobre isso; status do pedido atual não informado.
- Promessas ou pendências assumidas pelo assistente: O assistente se ofereceu para encaminhar o pedido para um atendente humano por e-mail para esclarecer o atraso e obter mais informações.

RESUMO DA CONVERSA: Marina consultou o status do seu pedido de 80 licenças do plano Pro, que está atrasado, e respondeu a perguntas sobre suas preferências de contato e sobre o plano de suporte, ao qual o assistente se dispôs a encaminhar a um atendente humano.
```

Resposta final T11 (nome/empresa lembrados?): Seu nome é Marina e você é da empresa Acme. Como posso ajudar você hoje?

## Como interpretar a janela deslizante
Com janela de 10 trocas (20 mensagens), as mensagens de enchimento empurram as primeiras trocas para fora da janela em memória. Se T11 não lembrar de Marina/Acme, a causa pode ser a janela (não só a compressão). Rode com `--window=50` para isolar o efeito da compressão (com 10 trocas e entradas limitadas a 1000 caracteres, atingir 4096 tokens é difícil).