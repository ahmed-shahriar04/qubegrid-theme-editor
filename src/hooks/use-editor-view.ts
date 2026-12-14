import { useCallback, useState, useSyncExternalStore } from "react";
import type { PreviewMode, Section } from "@/types/theme";

const compactQuery = "(max-width: 800px)";

export function useEditorView() {
  const [section, setSection] = useState<Section>("general");
  const [mode, setMode] = useState<PreviewMode>("desktop");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(compactQuery);
    const handleChange = (event: MediaQueryListEvent) => {
      if (!event.matches) setDrawerOpen(false);
      notify();
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);
  const compact = useSyncExternalStore(subscribe, () => window.matchMedia(compactQuery).matches, () => false);

  function selectSection(nextSection: Section) {
    setSection(nextSection);
    if (compact) setDrawerOpen(true);
  }

  return { section, mode, setMode, selectSection, drawerOpen: compact && drawerOpen, setDrawerOpen };
}

