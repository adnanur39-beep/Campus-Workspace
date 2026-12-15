import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs) { return twMerge(clsx(inputs)); }
export function isInstitutionalEmail(email = "") {
  return /^[^@\s]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email.trim());
}