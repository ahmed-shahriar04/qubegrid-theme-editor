import type { ThemeConfig } from "@/types/theme";

export type PreviewMessage = { type: "request" } | { type: "draft"; theme: ThemeConfig }
  | { type: "replay"; event: string; sectionId: string };

export function openPreviewChannel(id: string) {
  return typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(`qubegrid.preview.${id}`);
}

export function currentPreviewId() {
  const id = new URLSearchParams(window.location.search).get("live");
  return id && /^[a-f0-9-]{36}$/i.test(id) ? id : null;
}

