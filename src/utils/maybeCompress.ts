import { ContextWindow } from "./contextWindow.ts";
import { estimateTokens } from "./estimateTokens.ts";
import { summarizeHistory } from "./summarizeHistory.ts";
import type { Message } from "../types.ts";

const MAX_TOKENS = 4096;

export async function maybeCompress(contextWindow: ContextWindow): Promise<Message[]> {
    const history = contextWindow.getHistory();

    if (!contextWindow.overflowed() && estimateTokens(contextWindow) < MAX_TOKENS) {
        return history;
    }

    let half = Math.floor(history.length / 2);
    half -= half % 2;
    if (half === 0) {
        return history;
    }

    const previousSummary = contextWindow.getSummary();
    const toSummarize: Message[] = [
        ...(previousSummary
            ? [{ role: "user" as const, content: `Resumo anterior (já consolidado):\n${previousSummary}` }]
            : []),
        ...history.slice(0, half),
    ];

    const summary = await summarizeHistory(toSummarize);
    contextWindow.archiveOldest(half, summary);
    return contextWindow.getHistory();
}
