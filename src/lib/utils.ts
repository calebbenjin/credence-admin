import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Naira formatter shared by every screen that shows a financing/trade amount. */
export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`
}
