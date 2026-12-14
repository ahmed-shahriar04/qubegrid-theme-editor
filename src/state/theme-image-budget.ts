import type { ThemeConfig } from "@/types/theme";

const imageBudget = 24 * 1024 * 1024;
const imageContents = new WeakMap<ThemeConfig, readonly string[]>();

function images(theme: ThemeConfig) {
  const cached = imageContents.get(theme);
  if (cached) return cached;

  const urls: string[] = [];
  function visit(value: unknown) {
    if (Array.isArray(value)) {
      value.forEach(visit);
    } else if (value && typeof value === "object") {
      if ("dataUrl" in value && typeof value.dataUrl === "string" && value.dataUrl.startsWith("data:image/")) {
        urls.push(value.dataUrl);
      } else {
        Object.values(value).forEach(visit);
      }
    }
  }

  visit(theme);
  imageContents.set(theme, urls);
  return urls;
}

export function estimatedImageStorage(theme: ThemeConfig) {
  return images(theme).reduce((sum, url) => sum + url.length, 0);
}

export function limitImageHistory(previous: ThemeConfig[], draft: ThemeConfig) {
  const retained = new Set(images(draft));
  let total = 0;
  retained.forEach(url => { total += url.length; });

  for (let index = previous.length - 1; index >= 0; index--) {
    const added = new Set(images(previous[index]).filter(url => !retained.has(url)));
    let size = 0;
    added.forEach(url => { size += url.length; });
    // Always keep the immediate undo step, including a reset of a large draft.
    if (size > 0 && total + size > imageBudget && index < previous.length - 1) return previous.slice(index + 1);
    added.forEach(url => retained.add(url));
    total += size;
  }
  return previous;
}

