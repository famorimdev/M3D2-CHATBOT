export type Message = {
    role: "user" | "assistant";
    content: string;
};

export type IRepository<T> = {
    save(sessionId: string, data: T): void;
    load(sessionId: string): T;
}

export type ValidationResult = {
    isValid: boolean;
    errors: string[];
  }