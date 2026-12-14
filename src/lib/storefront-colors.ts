const cream = "#F5EFE6";
const muted = "#665C51";
const black = "#000000";
const white = "#FFFFFF";

function luminance(hex: string) {
  const channels = [1, 3, 5].map(offset => {
    const srgb = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function readableInk(background: string, preferred: string) {
  const surface = luminance(background) + 0.05;
  const text = luminance(preferred) + 0.05;
  if (Math.max(surface, text) / Math.min(surface, text) >= 4.5) return preferred;

  return surface / 0.05 >= 1.05 / surface ? black : white;
}

export function storefrontColors(primary: string, secondary: string, text = primary) {
  return {
    "--store-ink": primary,
    "--store-surface": secondary,
    "--store-cream": cream,
    "--store-text": readableInk(secondary, text),
    "--store-muted": readableInk(secondary, muted),
    "--store-warm-text": readableInk(cream, text),
    "--store-warm-muted": readableInk(cream, muted),
    "--store-on-primary": readableInk(primary, white),
  };
}

