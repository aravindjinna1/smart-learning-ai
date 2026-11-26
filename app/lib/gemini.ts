import { GoogleGenAI } from "@google/genai";

export class GeminiApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = "GEMINI_ERROR") {
    super(message);
    this.name = "GeminiApiError";
    this.status = status;
    this.code = code;
  }
}

const PLACEHOLDER_KEYS = new Set([
  "",
  "MY_GEMINI_API_KEY",
  "YOUR_GEMINI_API_KEY",
  "YOUR_API_KEY",
  "REPLACE_ME",
]);

export function hasConfiguredGeminiKey(): boolean {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  return Boolean(apiKey && !PLACEHOLDER_KEYS.has(apiKey));
}

export function isApiKeyRelatedError(err: unknown): boolean {
  if (err instanceof GeminiApiError) {
    return err.code === "API_KEY_MISSING" || err.code === "API_KEY_INVALID" || err.code === "PERMISSION_DENIED";
  }
  const msg = err instanceof Error ? err.message : String(err || "");
  return /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|GEMINI_API_KEY is not configured/i.test(msg);
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || PLACEHOLDER_KEYS.has(apiKey)) {
    throw new GeminiApiError(
      "GEMINI_API_KEY is not configured. Please select or add a valid API key in the Settings > Secrets panel.",
      503,
      "API_KEY_MISSING"
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function isRetryableError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED|NOT_FOUND/i.test(msg)) {
    return false;
  }
  return /429|500|502|503|504|ECONNRESET|ETIMEDOUT|fetch failed/i.test(msg);
}

export async function withGeminiRetry<T>(
  operation: () => Promise<T>,
  maxRetries = 2
): Promise<T> {
  let attempt = 0;
  let lastError: unknown;

  while (attempt <= maxRetries) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt === maxRetries || !isRetryableError(err)) {
        throw err;
      }
      const delayMs = 400 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      attempt++;
    }
  }

  throw lastError;
}

export function formatGeminiError(err: unknown): {
  status: number;
  error: string;
  code: string;
} {
  if (err instanceof GeminiApiError) {
    return {
      status: err.status,
      error: err.message,
      code: err.code,
    };
  }

  const rawMsg = err instanceof Error ? err.message : String(err || "Unknown error");

  if (/API_KEY_INVALID|API key not valid/i.test(rawMsg)) {
    return {
      status: 400,
      error:
        "The configured Gemini API key is not valid. Please check or select a valid GEMINI_API_KEY in Settings > Secrets.",
      code: "API_KEY_INVALID",
    };
  }

  if (/PERMISSION_DENIED|403/i.test(rawMsg)) {
    return {
      status: 403,
      error:
        "Permission denied for the Gemini API request. Please verify your GEMINI_API_KEY permissions in Settings > Secrets.",
      code: "PERMISSION_DENIED",
    };
  }

  if (/RESOURCE_EXHAUSTED|429/i.test(rawMsg)) {
    return {
      status: 429,
      error:
        "Gemini API rate limit or quota exceeded. Please retry shortly or select a billing-enabled key in Settings > Secrets.",
      code: "RESOURCE_EXHAUSTED",
    };
  }

  if (/NOT_FOUND|404/i.test(rawMsg)) {
    return {
      status: 404,
      error: "The requested AI model is currently unavailable.",
      code: "MODEL_NOT_FOUND",
    };
  }

  return {
    status: 500,
    error: rawMsg || "An unexpected AI service error occurred.",
    code: "INTERNAL_ERROR",
  };
}
