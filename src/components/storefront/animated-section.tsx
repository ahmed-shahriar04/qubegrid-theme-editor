import { useStorefrontReducedMotion } from "@/hooks/use-storefront-reduced-motion";
import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useAnimationControls, useInView } from "framer-motion";
import { defaultAnimation } from "@/data/section-library";
import { sectionReplayEvent } from "@/lib/section-preview";
import type { SectionAnimation, StoreSection } from "@/types/store-section";

const entrance = {
  None: {},
  "Fade In": { opacity: 0.4 },
  "Slide Up": { opacity: 0.35, y: 22 },
  "Slide Down": { opacity: 0.35, y: -22 },
  "Slide Left": { opacity: 0.35, x: 22 },
  "Slide Right": { opacity: 0.35, x: -22 },
  "Zoom In": { opacity: 0.35, scale: 0.96 },
  Staggered: { opacity: 0.45 },
};
const end = { opacity: 1, x: 0, y: 0, scale: 1 };
const easings = { "Ease out": "easeOut", "Ease in": "easeIn", "Ease in out": "easeInOut", Linear: "linear" } as const;
const cssEasings = { "Ease out": "ease-out", "Ease in": "ease-in", "Ease in out": "ease-in-out", Linear: "linear" };

export function AnimatedSection({ section, style, children }: {
  section: StoreSection; style: CSSProperties; children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const inView = useInView(ref, { once: true });
  const reduced = useStorefrontReducedMotion();
  const animation = section.animation ?? defaultAnimation;
  const played = useRef(false);
  const staggered = useRef<Animation[]>([]);
  const canPlay = animation.enabled && animation.type !== "None" && !reduced;

  const cancelStaggered = useCallback(() => {
    staggered.current.forEach(item => item.cancel());
    staggered.current = [];
  }, []);

  const play = useCallback((settings: SectionAnimation, extraDelay = 0) => {
    if (!ref.current) return;
    controls.stop();
    cancelStaggered();
    const { type, duration, delay, easing } = settings;
    const startDelay = delay + extraDelay;
    const targets = type === "Staggered" ? [...ref.current.querySelectorAll("[data-stagger] > *")] : [];
    if (targets.length) {
      controls.set(end);
      staggered.current = targets.map((node, index) => node.animate(
        [{ opacity: 0.32, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration, delay: startDelay + Math.min(index, 10) * 65, easing: cssEasings[easing], fill: "backwards" },
      ));
      return;
    }
    controls.set({ ...end, ...entrance[type] });
    void controls.start({ ...end, transition: { duration: duration / 1000, delay: startDelay / 1000, ease: easings[easing] } });
  }, [controls, cancelStaggered]);

  useEffect(() => {
    if (!canPlay) {
      played.current = false;
      cancelStaggered();
      controls.stop();
      controls.set(end);
      return;
    }
    if (!played.current && (!animation.reveal || inView)) {
      played.current = true;
      play(animation);
    }
  }, [animation, canPlay, inView, play, controls, cancelStaggered]);

  useEffect(() => {
    function replay(event: Event) {
      if (!(event instanceof CustomEvent) || event.detail !== section.id || !canPlay) return;
      ref.current?.scrollIntoView({ block: "start", behavior: "auto" });
      played.current = true;
      play(animation, document.querySelector(".settings-drawer") ? 280 : 0);
    }

    window.addEventListener(sectionReplayEvent, replay);
    return () => window.removeEventListener(sectionReplayEvent, replay);
  }, [section.id, canPlay, animation, play]);

  useEffect(() => cancelStaggered, [cancelStaggered]);

  return <motion.div ref={ref} className="builder-section" id={section.id} data-align={section.layout.align}
    style={style} animate={controls} initial={false}>{children}</motion.div>;
}

