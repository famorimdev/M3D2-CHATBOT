import type { ValidationResult } from "../types.ts";

export function validateInput(
  input: string,
  blocked: string[],
  maxLength = 1000
): ValidationResult {
  const errors: string[] = [];

  if (!input || input.trim() === "") {
    errors.push("A mensagem não pode estar vazia.");
  }

  const normalized = input.toLowerCase();
  if (blocked.some(blockedWord => normalized.includes(blockedWord.toLowerCase()))) {
    errors.push("Por segurança, não posso processar dados sensíveis (CPF, CNH, PIX ou cartão). Reescreva a mensagem sem eles.");
  }

  if (input.length > maxLength) {
    errors.push(`A mensagem excede o limite de ${maxLength} caracteres.`);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}