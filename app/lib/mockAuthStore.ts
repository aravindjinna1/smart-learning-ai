import crypto from "crypto";

export interface MockUser {
  id: string;
  FullName: string;
  Email: string;
  Password: string;
  resetToken?: string;
  resetTokenExpiry?: number;
  createdAt: number;
}

declare global {
  var __learnexaUsers: Map<string, MockUser> | undefined;
}

export function getUserStore(): Map<string, MockUser> {
  if (!globalThis.__learnexaUsers) {
    globalThis.__learnexaUsers = new Map<string, MockUser>();
  }
  return globalThis.__learnexaUsers;
}

export function getJwtSecret(): string {
  return process.env.JWT_SECRET_KEY || "learnexa-local-dev-secret";
}

export function generateUserId(): string {
  return crypto.randomUUID();
}
