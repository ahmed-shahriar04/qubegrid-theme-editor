export function normalizeHex(value: string) {
  const hex = value.trim().replace(/^#/, "");
  if (/^[\da-f]{6}$/i.test(hex)) return `#${hex.toUpperCase()}`;
  if (/^[\da-f]{3}$/i.test(hex)) return `#${Array.from(hex, digit => digit.repeat(2)).join("").toUpperCase()}`;
  return null;
}

export function webUrl(value: string) {
  const url = value.trim();
  if (!/^https?:\/\//i.test(url) || /[\\\s]/.test(url)) return null;

  try {
    const parsed = new URL(url);
    return parsed.username || parsed.password ? null : parsed.href;
  } catch {
    return null;
  }
}

function localPath(value: string) {
  return /^\/(?!\/)/.test(value) && !/[\\\s]/.test(value) ? value : null;
}

export function imageUrl(value: string) {
  return localPath(value.trim()) ?? webUrl(value);
}

export function previewLink(value: string) {
  const trimmed = value.trim();
  if (/^#[^\s]*$/.test(trimmed)) return { href: trimmed };

  const href = localPath(trimmed) ?? webUrl(trimmed);
  return href ? { href, target: "_blank" as const } : null;
}

