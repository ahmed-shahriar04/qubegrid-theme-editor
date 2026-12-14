import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from "react";
import { defaultTheme } from "@/data/storefront";
import { sameTheme } from "@/lib/theme-equality";
import type { FixedSection, ThemeConfig } from "@/types/theme";
import type { StoreSection } from "@/types/store-section";
import { limitImageHistory } from "./theme-image-budget";
import { loadSavedTheme, persistTheme } from "./theme-storage";

const historyLimit = 50;

interface State {
  draft: ThemeConfig;
  previous: ThemeConfig[];
  future: ThemeConfig[];
  editGroup?: symbol;
  saved: ThemeConfig;
  ready: boolean;
  feedback: string;
}

const initialState: State = {
  draft: defaultTheme,
  previous: [],
  future: [],
  saved: defaultTheme,
  ready: false,
  feedback: "",
};

type Action =
  | { type: "restore"; theme: ThemeConfig }
  | { type: "edit"; apply: (draft: ThemeConfig) => ThemeConfig; group?: symbol }
  | { type: "end-edit"; group: symbol }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset" }
  | { type: "saved"; theme: ThemeConfig }
  | { type: "save-failed"; quota: boolean };

function commit(state: State, draft: ThemeConfig, group?: symbol, feedback = ""): State {
  if (draft === state.draft) return state;

  return {
    ...state,
    draft,
    previous: group && state.editGroup === group ? state.previous : limitImageHistory([...state.previous, state.draft].slice(-historyLimit), draft),
    future: [],
    editGroup: group,
    feedback,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "restore":
      return { ...initialState, draft: action.theme, saved: action.theme, ready: true };
    case "edit":
      return commit(state, action.apply(state.draft), action.group);
    case "end-edit": {
      if (state.editGroup !== action.group) return state;
      const original = state.previous.at(-1);
      if (original && sameTheme(original, state.draft)) {
        return { ...state, draft: original, previous: state.previous.slice(0, -1), editGroup: undefined };
      }
      return { ...state, editGroup: undefined };
    }
    case "undo": {
      const draft = state.previous.at(-1);
      if (!draft) return state;
      return {
        ...state, draft, previous: state.previous.slice(0, -1), future: [state.draft, ...state.future],
        editGroup: undefined, feedback: "Change undone.",
      };
    }
    case "redo": {
      const [draft, ...future] = state.future;
      if (!draft) return state;
      return {
        ...state, draft, previous: [...state.previous, state.draft], future,
        editGroup: undefined, feedback: "Change redone.",
      };
    }
    case "reset":
      return commit(state, defaultTheme, undefined, "Default theme restored.");
    case "saved":
      return { ...state, saved: action.theme, editGroup: undefined, feedback: "Changes saved." };
    case "save-failed":
      return {
        ...state,
        feedback: action.quota
          ? "Browser storage is full. Try smaller images or free up space."
          : "Could not save changes in this browser.",
      };
  }
}

type SectionUpdate<K extends FixedSection> = (current: ThemeConfig[K]) => ThemeConfig[K];

interface ThemeEditorState {
  theme: ThemeConfig;
  updateSection: <K extends FixedSection>(section: K, update: SectionUpdate<K>, discrete?: boolean) => void;
  updateSections: (update: (items: StoreSection[]) => StoreSection[], discrete?: boolean) => void;
  beginEditGroup: () => void;
  endEditGroup: () => void;
  canUndo: boolean;
  canRedo: boolean;
  dirty: boolean;
  canReset: boolean;
  feedback: string;
  save: () => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
}

const ThemeContext = createContext<ThemeEditorState | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const editGroup = useRef<symbol | undefined>(undefined);

  useEffect(() => {
    dispatch({ type: "restore", theme: loadSavedTheme() });
  }, []);

  useEffect(() => {
    function handleHistoryShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.altKey || !(event.ctrlKey || event.metaKey)) return;
      const target = event.target;
      if (target instanceof HTMLElement && (
        target.isContentEditable || target.matches("textarea, input[data-theme-edit]") || target.closest(".reset-dialog")
      )) return;

      const key = event.key.toLowerCase();
      const action = key === "z" ? (event.shiftKey ? "redo" : "undo") : key === "y" && event.ctrlKey && !event.shiftKey ? "redo" : null;
      if (!action) return;

      event.preventDefault();
      dispatch({ type: action });
    }

    window.addEventListener("keydown", handleHistoryShortcut);
    return () => window.removeEventListener("keydown", handleHistoryShortcut);
  }, []);

  const dirty = state.ready && !sameTheme(state.draft, state.saved);

  function updateSection<K extends FixedSection>(section: K, update: SectionUpdate<K>, discrete = false) {
    dispatch({
      type: "edit",
      group: discrete ? undefined : editGroup.current,
      apply: draft => {
        const next = update(draft[section]);
        return next === draft[section] ? draft : { ...draft, [section]: next };
      },
    });
  }

  function save() {
    if (!dirty) return;
    try {
      persistTheme(JSON.stringify(state.draft));
      dispatch({ type: "saved", theme: state.draft });
    } catch (error) {
      dispatch({ type: "save-failed", quota: error instanceof DOMException && error.name === "QuotaExceededError" });
    }
  }

  return (
    <ThemeContext.Provider value={{
      theme: state.draft,
      updateSection,
      updateSections: (update, discrete = true) => dispatch({
        type: "edit",
        group: discrete ? undefined : editGroup.current,
        apply: draft => {
          const sections = update(draft.sections);
          return sections === draft.sections ? draft : { ...draft, sections };
        },
      }),
      beginEditGroup: () => { editGroup.current = Symbol(); },
      endEditGroup: () => {
        const group = editGroup.current;
        editGroup.current = undefined;
        if (group) dispatch({ type: "end-edit", group });
      },
      canUndo: state.previous.length > 0,
      canRedo: state.future.length > 0,
      dirty,
      canReset: state.ready && !sameTheme(state.draft, defaultTheme),
      feedback: state.feedback,
      save,
      reset: () => dispatch({ type: "reset" }),
      undo: () => dispatch({ type: "undo" }),
      redo: () => dispatch({ type: "redo" }),
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeEditor() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("Theme settings require a ThemeProvider.");
  return context;
}

export function useThemeSection<K extends FixedSection>(section: K) {
  const { theme, updateSection } = useThemeEditor();

  function setField<F extends keyof ThemeConfig[K]>(field: F, value: ThemeConfig[K][F], discrete = false) {
    updateSection(section, current => Object.is(current[field], value) ? current : { ...current, [field]: value }, discrete);
  }

  return {
    settings: theme[section],
    setField,
    update: (update: SectionUpdate<K>) => updateSection(section, update),
  };
}


export function useStoreSection<T extends StoreSection>(section: T) {
  const { updateSections } = useThemeEditor();
  const update = (apply: (current: T) => T, discrete = false) => {
    updateSections(items => items.map(item => item.id === section.id && item.type === section.type
      ? apply(item as T) : item), discrete);
  };

  return {
    update,
    setEnabled: (enabled: boolean) => update(current => ({ ...current, enabled }), true),
    setConfig: <K extends keyof T["config"]>(key: K, value: T["config"][K], discrete = false) =>
      update(current => ({ ...current, config: { ...current.config, [key]: value } }), discrete),
  };
}