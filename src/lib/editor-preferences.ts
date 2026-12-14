export const appearanceKey = "qubegrid.editor.appearance";
export const sidebarKey = "qubegrid.editor.sidebar";
export const darkQuery = "(prefers-color-scheme: dark)";

// Run before the dashboard paints, including when storage is unavailable.
export const initializeEditorPreferences = `(() => {
  const root = document.documentElement;
  let appearance, sidebar;
  try {
    appearance = localStorage.getItem(${JSON.stringify(appearanceKey)});
    sidebar = localStorage.getItem(${JSON.stringify(sidebarKey)});
  } catch {}
  const explicit = appearance === "light" || appearance === "dark";
  root.classList.toggle("dark", explicit ? appearance === "dark" : matchMedia(${JSON.stringify(darkQuery)}).matches);
  root.toggleAttribute("data-appearance-override", explicit);
  root.toggleAttribute("data-sidebar-expanded", sidebar === "expanded");
})();`;

