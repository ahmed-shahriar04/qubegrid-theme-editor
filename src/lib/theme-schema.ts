export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function hasUniqueIds<T extends { id: string }>(items: readonly T[]) {
  return new Set(items.map(item => item.id)).size === items.length;
}

export function choice<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  return options.find(option => option === value) ?? fallback;
}

export function boundedNumber(value: unknown, fallback: number, min: number, max: number) {
  return typeof value === "number" && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
}

// Merge only declared scalar fields. Nested collections have their own readers.
export function readScalars<T extends object>(value: unknown, defaults: T): T {
  if (!isRecord(value)) return defaults;
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T & string)[]) {
    const fallback = defaults[key];
    const candidate = value[key];
    if ((typeof fallback === "string" && typeof candidate === "string") ||
      (typeof fallback === "boolean" && typeof candidate === "boolean") ||
      (typeof fallback === "number" && typeof candidate === "number" && Number.isFinite(candidate))) {
      result[key] = candidate as T[typeof key];
    }
  }
  return result;
}

