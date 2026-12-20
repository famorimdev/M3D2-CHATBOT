import { ContextWindow } from "./contextWindow.ts";
import { estimateTokens } from "./estimateTokens.ts";
import { summarizeHistory } from "./summarizeHistory.ts";
import type { Message } from "../types.ts";

const MAX_TOKENS = 4096;
export async function maybeCompress(contextWindow: ContextWindow ): Promise<Message[]> {
    const tokens = estimateTokens(contextWindow);
    if (tokens < MAX_TOKENS) {
        return contextWindow.getHistory()
    }

    let half = Math.floor(contextWindow.getHistory().length / 2);
    half -= half % 2;
    const messagesToKeep = contextWindow.getHistory().slice(half)
    const messagesToSummarize = contextWindow.getHistory().slice(0, half)
    
    const summary = await summarizeHistory(messagesToSummarize);
    return   [
        { role: "user", content: `Resumo das conversas anteriores:\n${summary}` },
        { role: "assistant", content: `Entendido. Vou continuar a conversa com você.` },
        ...messagesToKeep
    ];
} 