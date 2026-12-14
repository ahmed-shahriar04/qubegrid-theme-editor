import { Box, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Section } from "@/types/theme";
import { sections, sectionOrder } from "./sections";

export function EditorNavigation({ active, onSelect, expanded, onToggle }: {
  active: Section;
  onSelect: (section: Section) => void;
  expanded: boolean;
  onToggle: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const toggleLabel = expanded ? "Collapse sidebar" : "Expand sidebar";

  return (
    <nav className="editor-rail" aria-label="Theme sections">
      <div className="rail-brand" aria-hidden="true"><Box size={24} strokeWidth={2.2} /></div>
      <button
        type="button"
        className="rail-toggle"
        aria-label={toggleLabel}
        aria-expanded={expanded}
        aria-controls="theme-section-links"
        title={toggleLabel}
        onClick={onToggle}
      >
        <PanelLeftOpen className="rail-open-icon" size={19} aria-hidden="true" />
        <PanelLeftClose className="rail-close-icon" size={19} aria-hidden="true" />
      </button>
      <div className="rail-links" id="theme-section-links">
        {sectionOrder.map((section) => {
          const { icon: Icon, label } = sections[section];

          return (
            <motion.button
              key={section}
              type="button"
              className="rail-button"
              aria-label={label}
              aria-pressed={section === active}
              onClick={() => onSelect(section)}
              whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            >
              {section === active && (
                <motion.span
                  className="rail-active"
                  layoutId={reducedMotion ? undefined : "active-section"}
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="rail-icon"><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span>
              <span className="rail-label" aria-hidden="true">{label}</span>
              <span className="rail-tooltip" role="tooltip">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

