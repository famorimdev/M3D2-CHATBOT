import { ContextWindow } from "./contextWindow.ts";

export function estimateTokens(contextWindow: ContextWindow ): number {
    const averageCharsPerToken = 3

    return contextWindow.getHistory().reduce((acc, message) => {
        const messageLength = message.content.length;
        const estimatedTokens = Math.ceil(messageLength / averageCharsPerToken);
        return acc + estimatedTokens;
    }, 0);
} 