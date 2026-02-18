import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPKR(paisa: number): string {
  const rupees = paisa / 100;
  return `Rs. ${rupees.toLocaleString("en-PK")}`;
}

export function validatePakistaniPhone(phone: string): boolean {
  return /^03\d{9}$/.test(phone);
}

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sessionId = localStorage.getItem("faraz_session_id");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem("faraz_session_id", sessionId);
  }
  return sessionId;
}

export function getDiscountPercent(price: number, compareAt: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
