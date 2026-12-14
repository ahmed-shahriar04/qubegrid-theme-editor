import { useSyncExternalStore } from "react";
import { appearanceKey, darkQuery, sidebarKey } from "@/lib/editor-preferences";

const changeEvent = "qubegrid:editor-preferences";
const initialPreferences = "light:collapsed";

function subscribe(notify: () => void) {
  const system = window.matchMedia(darkQuery);
  const handleSystemChange = (event: MediaQueryListEvent) => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-appearance-override")) {
      root.classList.toggle("dark", event.matches);
      notify();
    }
  };

  window.addEventListener(changeEvent, notify);
  system.addEventListener("change", handleSystemChange);
  return () => {
    window.removeEventListener(changeEvent, notify);
    system.removeEventListener("change", handleSystemChange);
  };
}

function readPreferences() {
  const root = document.documentElement;
  const appearance = root.classList.contains("dark") ? "dark" : "light";
  const sidebar = root.hasAttribute("data-sidebar-expanded") ? "expanded" : "collapsed";
  return `${appearance}:${sidebar}`;
}

function persistPreference(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Keep the preference active for this page when storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function useEditorPreferences() {
  const preferences = useSyncExternalStore(subscribe, readPreferences, () => initialPreferences);
  const dark = preferences.startsWith("dark:");
  const sidebarExpanded = preferences.endsWith(":expanded");

  function toggleAppearance() {
    const root = document.documentElement;
    const enabled = root.classList.toggle("dark");
    root.setAttribute("data-appearance-override", "");
    persistPreference(appearanceKey, enabled ? "dark" : "light");
  }

  function toggleSidebar() {
    const expanded = document.documentElement.toggleAttribute("data-sidebar-expanded");
    persistPreference(sidebarKey, expanded ? "expanded" : "collapsed");
  }

  return { dark, sidebarExpanded, toggleAppearance, toggleSidebar };
}

