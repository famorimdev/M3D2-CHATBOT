import * as readline from "readline/promises";
import { streamProcess } from "./utils/stream-process.ts";
import { ContextWindow } from "./utils/contextWindow.ts";
import { MessageRepository } from "./contextWindowRepository.ts";
import { randomUUID } from "crypto";
import { maybeCompress } from "./utils/maybeCompress.ts";
import { stitchContext } from "./utils/stitchContext.ts";
import { validateInput } from "./utils/validateInput.ts";
import { validateOutput } from "./utils/validateOutput.ts";
import { createAssistentPrompt } from "./utils/createAssistentPrompt.ts";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const sessionId = process.argv[2] || randomUUID();

const contextWindow = new ContextWindow();
const contextWindowRepository = new MessageRepository();

const loadedMessages = contextWindowRepository.load(sessionId);

loadedMessages.forEach(message => {
    contextWindow.restore(message);
});


console.log("Sessão atual: ", sessionId);

if (loadedMessages.length > 0) {
    console.log("Sessão carregada com " + loadedMessages.length + " mensagens",);
}

while (true) {
    
    const question = await rl.question("Você *DIGITE* aqui sua pergunta: ");

    if (question.toLowerCase() === "exit") {
        break;
    }

    const inputResult = validateInput(
        question,
        [
         "pix", "cpf", "cnh", "cartão de crédito"
        ]
      );
      if (!inputResult.isValid) {
        console.log("Entrada inválida:", inputResult.errors.join(", ")); 
        continue;
      }
    const userMessage = contextWindow.addUserMessage(question);
    contextWindowRepository.save(sessionId, userMessage);

    process.stdout.write("AI: Analisando a sua pergunta...\n\n");

    const compressedHistory = await maybeCompress(contextWindow);
    const stitchedHistory = stitchContext({
        summary: contextWindow.getSummary(),
        recentMessages: compressedHistory
    });

    const systemRole = createAssistentPrompt();

    const answer = await streamProcess(stitchedHistory, systemRole);

    const outputResult = validateOutput(answer, [
        "senha", "pix", "cpf", "cnh", "cartão de crédito"
    ]);
    if (!outputResult.isValid) {
        console.log("Saída inválida:", outputResult.errors.join(", "));
        continue;
    }

    process.stdout.write(answer);

    const assistantMessage = contextWindow.addAssistantMessage(answer);
    contextWindowRepository.save(sessionId, assistantMessage);

    process.stdout.write("\n");

}
console.log("Sessão finalizada para reiniciar a sessão, use o comando: node chatbot.ts <sessionId>");
console.log("Sessão atual: ", sessionId);
rl.close();