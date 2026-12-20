import { openApi } from "../client/open-api.ts";
import { withRetry } from "./retry-exponencial.ts";
import type { Message } from "../types.ts";

export async function streamProcess(history: Message[], systemRole: string = "Você é um assistente de IA que responde perguntas de forma concisa e objetiva.", question: string = ""): Promise<string> {
    return await withRetry(async () => {
            const response = await openApi.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [ 
                    { role: "system", content: systemRole },
                    ...history
                ]
                ,
                stream: true,
            });
        
            let answer = "";
        
            for await (const chunk of response) {
                answer += chunk.choices[0]?.delta?.content || "";
            }
        
            return answer;
        });
}