import type { ThemeConfig } from "@/types/theme";

function sameValue(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  if (Array.isArray(left)) {
    return Array.isArray(right) && left.length === right.length
      && left.every((value, index) => sameValue(value, right[index]));
  }
  if (!left || !right || typeof left !== "object" || typeof right !== "object" || Array.isArray(right)) return false;

  const fields = Object.entries(left);
  const other = right as Record<string, unknown>;
  return fields.length === Object.keys(other).length
    && fields.every(([key, value]) => Object.hasOwn(other, key) && sameValue(value, other[key]));
}

export function sameTheme(left: ThemeConfig, right: ThemeConfig) {
  // Shared snapshots short-circuit at unchanged branches, including image uploads.
  return sameValue(left, right);
}

