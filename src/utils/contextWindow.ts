import type { Message } from "../types.ts";

export class ContextWindow {

    private history: Message[] = [];
    private summary = "";
    private readonly maxContextWindow: number;

    constructor(maxContextWindow: number = 10) {
        this.maxContextWindow = maxContextWindow;
    }

    public restore(message: Message) {
        this.history.push(message);
    }

    public addUserMessage(content: string): Message {
        const userMessage: Message = { role: "user", content };
        this.history.push(userMessage);
        return userMessage;
    }

    public addAssistantMessage(content: string): Message {
        const assistantMessage: Message = { role: "assistant", content };
        this.history.push(assistantMessage);
        return assistantMessage;
    }

    public getHistory() {
        return this.history;
    }

    public getSummary() {
        return this.summary;
    }

    public maxMessages() {
        return this.maxContextWindow * 2;
    }

    public overflowed() {
        return this.history.length > this.maxMessages();
    }

    public archiveOldest(count: number, summary: string) {
        this.summary = summary;
        this.history = this.history.slice(count);
    }
}
