import type { Message } from "../types.ts";

export class ContextWindow {

    private history: Message[] = [];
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
        this.slideWindow();
        return userMessage;
    }

    public addAssistantMessage(content: string): Message {
        const assistantMessage: Message = { role: "assistant", content };
        this.history.push(assistantMessage);
        this.slideWindow();
        return assistantMessage;
    }

    public getHistory() {
        return this.history;
    }

    public slideWindow() {
        const limit = this.maxContextWindow * 2
        if (this.history.length > limit) {
            this.history = this.history.slice(-limit);
        }
    }
}