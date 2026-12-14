import { useId, useRef, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HeroSettings, ProductSettings } from "@/components/settings/section-settings";
import { FooterSettings, GeneralSettings, HeaderSettings } from "@/components/settings/theme-settings";
import { AdditionalSectionSettings } from "@/components/settings/additional-section-settings";
import { AnimationSettings } from "@/components/settings/animation-settings";
import { ProductCarouselSettings, SlideshowSettings } from "@/components/settings/carousel-settings";
import { LayoutSettings } from "@/components/settings/layout-settings";
import { SectionManager } from "@/components/settings/section-manager";
import { createSection, sectionLibrary } from "@/data/section-library";
import { useThemeEditor } from "@/state/theme-editor-state";
import type { Section } from "@/types/theme";
import type { StoreSection } from "@/types/store-section";
import { sections } from "./sections";

function SectionSettings({ section }: { section: StoreSection }) {
  switch (section.type) {
    case "hero": return <HeroSettings section={section} />;
    case "products": return <ProductSettings section={section} />;
    case "slideshow": return <SlideshowSettings section={section} />;
    case "productCarousel": return <ProductCarouselSettings section={section} />;
    default: return <AdditionalSectionSettings section={section} />;
  }
}

export function SettingsPanel({ section, instanceId, onSelectInstance, closeAction }: {
  section: Section;
  instanceId?: string;
  onSelectInstance: (id?: string) => void;
  closeAction?: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const focusedInstance = useRef<string | undefined>(undefined);
  const anchorId = useId();
  const reducedMotion = useReducedMotion();
  const { theme, updateSections, beginEditGroup, endEditGroup } = useThemeEditor();
  const selected = theme.sections.find(item => item.id === instanceId);
  const instance = selected ?? theme.sections.find(item => item.type === section);
  const { label, icon: Icon, description } = selected
    ? { ...sectionLibrary[selected.type], description: selected.config.title }
    : sections[section];

  let content: ReactNode;
  if (instance) {
    content = <><SectionSettings section={instance} /><LayoutSettings section={instance} /><AnimationSettings section={instance} /></>;
  } else if (section === "general") {
    content = <><SectionManager onSelect={onSelectInstance} /><GeneralSettings /></>;
  } else if (section === "footer") {
    content = <FooterSettings />;
  } else if (section === "header") {
    content = <HeaderSettings />;
  } else {
    content = <Button type="button" onClick={() => {
      const item = createSection(section);
      updateSections(items => [...items, item]);
      onSelectInstance(item.id);
    }}>Add {sectionLibrary[section].label}</Button>;
  }

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div key={`${section}:${instance?.id ?? ""}`} className="settings-panel-content"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reducedMotion ? 0 : -3 }}
        transition={{ duration: reducedMotion ? 0 : 0.16 }}
        onAnimationComplete={() => {
          if (!selected) { focusedInstance.current = undefined; return; }
          if (focusedInstance.current !== selected.id) {
            focusedInstance.current = selected.id;
            heading.current?.focus({ preventScroll: true });
          }
        }}>
        <div className="settings-heading">
          <div className="settings-icon"><Icon size={19} /></div>
          <div className="builder-heading-text"><h2 ref={heading} tabIndex={-1}>{label}</h2><p>{description}</p></div>
          {closeAction}
        </div>
        <div className="settings-body"
          onFocusCapture={event => { if (event.target.hasAttribute("data-theme-edit")) beginEditGroup(); }}
          onBlurCapture={event => { if (event.target.hasAttribute("data-theme-edit")) endEditGroup(); }}>
          {selected && <Button type="button" variant="ghost" className="builder-back" onClick={() => onSelectInstance()}>
            <ArrowLeft size={15} /> Back to sections
          </Button>}
          {content}
          {instance && <div className="builder-anchor"><label htmlFor={anchorId}>Section link</label>
            <input id={anchorId} readOnly value={`#${instance.id}`} onFocus={event => event.currentTarget.select()} />
          </div>}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

