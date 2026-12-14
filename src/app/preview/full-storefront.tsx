"use client";

import { ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Storefront } from "@/components/storefront/storefront";
import { defaultTheme } from "@/data/storefront";
import { currentPreviewId, openPreviewChannel, type PreviewMessage } from "@/lib/live-preview";
import { carouselReplayEvent, sectionReplayEvent } from "@/lib/section-preview";
import { loadSavedTheme, themeStorageKey } from "@/state/theme-storage";

export function FullStorefront() {
  const [theme, setTheme] = useState(defaultTheme);

  useEffect(() => {
    const id = currentPreviewId();
    const channel = id ? openPreviewChannel(id) : null;

    function loadPersisted() {
      setTheme(loadSavedTheme());
    }

    loadPersisted();

    if (!channel) {
      function refresh({ key }: StorageEvent) {
        if (key === themeStorageKey || key === null) loadPersisted();
      }
      window.addEventListener("storage", refresh);
      return () => window.removeEventListener("storage", refresh);
    }

    const request = () => channel.postMessage({ type: "request" } satisfies PreviewMessage);
    const retry = window.setInterval(request, 350);
    const expiry = window.setTimeout(() => window.clearInterval(retry), 4000);

    channel.onmessage = ({ data }: MessageEvent<PreviewMessage>) => {
      if (data?.type === "draft" && data.theme?.general && Array.isArray(data.theme.sections)) {
        window.clearInterval(retry);
        window.clearTimeout(expiry);
        setTheme(data.theme);
      }
      if (data?.type === "replay" && (data.event === carouselReplayEvent || data.event === sectionReplayEvent)) {
        window.dispatchEvent(new CustomEvent(data.event, { detail: data.sectionId }));
      }
    };

    request();
    return () => {
      window.clearInterval(retry);
      window.clearTimeout(expiry);
      channel.close();
    };
  }, []);

  return (
    <main className="full-storefront">
      <Storefront theme={theme} />
      <Link className="full-storefront-return" href="/" aria-label="Open theme editor">
        <ArrowUpLeft size={15} aria-hidden="true" /> Theme Editor
      </Link>
    </main>
  );
}

