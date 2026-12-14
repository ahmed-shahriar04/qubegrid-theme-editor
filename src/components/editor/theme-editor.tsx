"use client";

import { Dialog as Drawer } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useEditorPreferences } from "@/hooks/use-editor-preferences";
import { useEditorView } from "@/hooks/use-editor-view";
import { carouselReplayEvent, sectionReplayEvent } from "@/lib/section-preview";
import { ThemeProvider } from "@/state/theme-editor-state";
import { EditorHeader } from "./editor-header";
import { EditorNavigation } from "./editor-navigation";
import { PreviewPanel } from "./preview-panel";
import { SettingsPanel } from "./settings-panel";
import { sections } from "./sections";

export function ThemeEditor() {
  return <ThemeProvider><EditorWorkspace /></ThemeProvider>;
}

function EditorWorkspace() {
  const { section, mode, setMode, selectSection, drawerOpen, setDrawerOpen } = useEditorView();

  const { dark, sidebarExpanded, toggleAppearance, toggleSidebar } = useEditorPreferences();
  const [instanceId, setInstanceId] = useState<string>();
  const settingsPanel = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    settingsPanel.current?.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }, [section, instanceId]);

  useEffect(() => {
    const closeDrawer = () => setDrawerOpen(false);
    window.addEventListener(sectionReplayEvent, closeDrawer);
    window.addEventListener(carouselReplayEvent, closeDrawer);
    return () => {
      window.removeEventListener(sectionReplayEvent, closeDrawer);
      window.removeEventListener(carouselReplayEvent, closeDrawer);
    };
  }, [setDrawerOpen]);

  return (
    <div className="editor-shell">
      <EditorNavigation active={section} onSelect={next => { setInstanceId(undefined); selectSection(next); }} expanded={sidebarExpanded} onToggle={toggleSidebar} />
      <EditorHeader dark={dark} onAppearanceChange={toggleAppearance} />
      <aside ref={settingsPanel} className="settings-panel" aria-label="Theme settings"><SettingsPanel section={section} instanceId={instanceId} onSelectInstance={setInstanceId} /></aside>
      <main className="editor-main"><PreviewPanel mode={mode} onModeChange={setMode} /></main>
      <Drawer.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <Drawer.Portal>
          <Drawer.Backdrop className="settings-backdrop" />
          <Drawer.Popup className="settings-drawer">
            <Drawer.Title className="sr-only">{sections[section].label} settings</Drawer.Title>
            <SettingsPanel section={section} instanceId={instanceId} onSelectInstance={setInstanceId} closeAction={(
              <Drawer.Close aria-label="Close settings" render={<Button variant="ghost" size="icon" className="drawer-close" />}>
                <X size={20} />
              </Drawer.Close>
            )} />
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}

