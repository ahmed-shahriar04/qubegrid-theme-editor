import { previewLink } from "./theme-values";

export function storefrontLink(value: string, anchors: readonly string[]) {
  const link = previewLink(value);
  if (link?.href.startsWith("#") && !anchors.includes(link.href)) return null;
  return link?.target ? { href: link.href, ...externalPreviewLink } : link;
}

export const newTabDescription = "storefront-opens-in-new-tab";

export const externalPreviewLink = {
  target: "_blank",
  rel: "noopener noreferrer",
  "aria-describedby": newTabDescription,
  title: "Opens in a new tab",
} as const;

