import { useEffect, useRef } from "react";
import { openPreviewChannel, type PreviewMessage } from "@/lib/live-preview";
import { carouselReplayEvent, sectionReplayEvent } from "@/lib/section-preview";
import type { ThemeConfig } from "@/types/theme";

export function useLivePreview(theme: ThemeConfig) {
  const connection = useRef<{ id: string; channel: BroadcastChannel } | null>(null);
  const latest = useRef(theme);

  useEffect(() => {
    latest.current = theme;
    const current = connection.current;
    if (!current) return;

    const timer = window.setTimeout(() => {
      current.channel.postMessage({ type: "draft", theme } satisfies PreviewMessage);
    }, 65);
    return () => window.clearTimeout(timer);
  }, [theme]);

  useEffect(() => {
    function relay(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "string") {
        connection.current?.channel.postMessage({
          type: "replay", event: event.type, sectionId: event.detail,
        } satisfies PreviewMessage);
      }
    }
    window.addEventListener(carouselReplayEvent, relay);
    window.addEventListener(sectionReplayEvent, relay);
    return () => {
      window.removeEventListener(carouselReplayEvent, relay);
      window.removeEventListener(sectionReplayEvent, relay);
      connection.current?.channel.close();
      connection.current = null;
    };
  }, []);

  return function openLivePreview() {
    if (!connection.current && typeof BroadcastChannel !== "undefined") {
      const id = crypto.randomUUID();
      const channel = openPreviewChannel(id);
      if (channel) {
        channel.onmessage = ({ data }: MessageEvent<PreviewMessage>) => {
          if (data?.type === "request") {
            channel.postMessage({ type: "draft", theme: latest.current } satisfies PreviewMessage);
          }
        };
        connection.current = { id, channel };
      }
    }

    const destination = connection.current ? `/preview?live=${connection.current.id}` : "/preview";
    window.open(destination, "_blank", "noopener,noreferrer");
  };
}

