import type { ValidationResult } from "../types.ts";

export function validateOutput(
  response: string,
  hallucinationSignals: string[],
): ValidationResult {
  const errors: string[] = [];

  if (hallucinationSignals.some(signal => response.toLowerCase().includes(signal.toLowerCase()))) {
    errors.push("A resposta continha termos sensíveis e foi bloqueada.");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}