import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Stable ASCII slug for in-app targets (`news-events?cat=policy-dossier`).
 * Derived from the visible label so a nav item and a category can never drift
 * apart: both sides call this on the same string.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Copy text and report whether it actually reached the clipboard.
 *
 * `navigator.clipboard` is missing on insecure origins and some in-app
 * browsers, and `writeText` rejects when the document is not focused or the
 * permission is denied. Callers must not toast "copied" unless this resolves
 * `true` (AGENTS §5: never claim something the code did not do).
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }

  // Legacy fallback: a hidden, off-screen textarea selection. Still no
  // guarantee, so the boolean is derived from whether the copy command ran.
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
