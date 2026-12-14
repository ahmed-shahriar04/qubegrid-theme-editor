import { useStorefrontReducedMotion } from "@/hooks/use-storefront-reduced-motion";
import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { carouselReplayEvent } from "@/lib/section-preview";
import type { CarouselOptions } from "@/types/store-section";

const easing = {
  "Ease out": "ease-out", "Ease in": "ease-in", "Ease in out": "ease-in-out", Linear: "linear",
} as const;
const motionEasing = {
  "Ease out": "easeOut", "Ease in": "easeIn", "Ease in out": "easeInOut", Linear: "linear",
} as const;

function TransitionPage({ children, duration, reduced, zoom, ease }: {
  children: ReactNode; duration: number; reduced: boolean; zoom: boolean; ease: keyof typeof motionEasing;
}) {
  const present = useIsPresent();
  return <motion.div className="builder-carousel-page" data-stagger={present || undefined}
    inert={!present} aria-hidden={!present || undefined}
    initial={reduced ? false : { opacity: 0, scale: zoom ? 0.96 : 1 }}
    animate={{ opacity: 1, scale: 1 }} exit={reduced ? undefined : { opacity: 0, scale: zoom ? 1.04 : 1 }}
    transition={{ duration, ease: motionEasing[ease] }}>
    {children}
  </motion.div>;
}

export function Carousel<T extends { id: string }>({ sectionId, label, items, settings, perView = 1, itemGap = settings.gap, render }: {
  sectionId: string; label: string; items: T[]; settings: CarouselOptions; perView?: number; itemGap?: number; render: (item: T) => ReactNode;
}) {
  const reduced = useStorefrontReducedMotion();
  const region = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [position, setPosition] = useState({ index: 0, edge: 0 });
  const [snap, setSnap] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const columns = perView === 1 ? 1 : width >= 760 ? perView : width >= 460 ? settings.tabletItems : settings.mobileItems;
  const pageCount = Math.ceil(items.length / columns);
  const index = Math.min(position.index, Math.max(0, pageCount - 1));
  const hasPages = pageCount > 1;
  const canPlay = settings.autoplay && !reduced && hasPages;
  const atEnd = !settings.loop && index === pageCount - 1;
  const running = canPlay && !(hovered && settings.pauseOnHover) && !(focused && settings.pauseOnFocus) && !paused && !atEnd;
  const sliding = settings.transition === "Slide" && !reduced;
  const clones = sliding && settings.loop && hasPages;
  const reversed = sliding && settings.direction === "Left to right";

  useEffect(() => {
    const node = region.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function move(direction: -1 | 1) {
    if (!hasPages || (clones && position.edge)) return;
    const target = index + direction;
    const next = settings.loop ? (target + pageCount) % pageCount : Math.max(0, Math.min(pageCount - 1, target));
    setPosition({ index: next, edge: clones && target !== next ? direction : 0 });
  }

  const nextPage = useEffectEvent(() => move(1));
  const demonstrate = useEffectEvent((scroll: boolean) => {
    if (scroll) region.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
    move(atEnd ? -1 : 1);
  });
  const motionKey = JSON.stringify([settings.transition, settings.direction, settings.duration, settings.easing]);
  const previousMotionKey = useRef(motionKey);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(nextPage, Math.max(settings.interval * 1000, settings.duration + 100));
    return () => window.clearTimeout(timer);
  }, [index, position.edge, running, settings.interval, settings.duration]);

  useEffect(() => {
    if (previousMotionKey.current === motionKey) return;
    previousMotionKey.current = motionKey;
    const timer = window.setTimeout(() => demonstrate(false), 200);
    return () => window.clearTimeout(timer);
  }, [motionKey]);

  useEffect(() => {
    let timer = 0;
    function replay(event: Event) {
      if (!(event instanceof CustomEvent) || event.detail !== sectionId) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => demonstrate(true), 260);
    }
    window.addEventListener(carouselReplayEvent, replay);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(carouselReplayEvent, replay);
    };
  }, [sectionId]);

  useEffect(() => {
    if (!position.edge) return;
    const timer = window.setTimeout(() => {
      setSnap(true);
      setPosition(current => ({ ...current, edge: 0 }));
    }, clones ? settings.duration + 30 : 0);
    return () => window.clearTimeout(timer);
  }, [position.edge, clones, settings.duration]);

  useEffect(() => {
    if (!snap) return;
    let frame = 0;
    const first = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setSnap(false)); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(frame); };
  }, [snap]);

  const pages = Array.from({ length: pageCount }, (_, page) => items.slice(page * columns, (page + 1) * columns));
  const trackPages = clones ? [pages[pageCount - 1], ...pages, pages[0]] : pages;
  const trackIndex = !clones ? index : position.edge === -1 ? 0 : position.edge === 1 ? pageCount + 1 : index + 1;
  const distance = (reversed ? 1 : -1) * trackIndex;
  const containerStyle = {
    "--carousel-gap": `${settings.gap}px`,
    "--carousel-item-gap": `${itemGap}px`,
    "--carousel-columns": columns,
  } as CSSProperties;
  const showArrows = settings.arrows || !settings.dots;
  const layered = settings.transition !== "Fade";
  const zoom = settings.transition === "Zoom";
  const duration = reduced ? 0 : settings.duration / (layered ? 1000 : 2000);

  return (
    <div ref={region} className="builder-carousel" role="region" aria-roledescription="carousel" aria-label={label} style={containerStyle}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={event => {
        if (!hasPages || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        move((event.key === "ArrowLeft") !== reversed ? -1 : 1);
      }}>
      {hasPages && <div className="builder-carousel-controls">
        {canPlay && <button type="button" aria-label={atEnd ? "Restart autoplay" : paused ? "Resume autoplay" : "Pause autoplay"}
          onClick={() => {
            if (atEnd) setPosition({ index: 0, edge: 0 });
            setPaused(value => atEnd ? false : !value);
          }}>{paused || atEnd ? <Play size={16} /> : <Pause size={16} />}</button>}
        {showArrows && <>
          <button type="button" aria-label="Previous slide" disabled={!settings.loop && index === 0} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next slide" disabled={!settings.loop && index === pageCount - 1} onClick={() => move(1)}><ChevronRight size={18} /></button>
        </>}
        <span aria-live={running ? "off" : "polite"}>{index + 1} / {pageCount}</span>
      </div>}
      <div className="builder-carousel-viewport"
        onPointerDown={event => {
          suppressClick.current = false;
          if (event.pointerType === "touch") gesture.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { gesture.current = null; }}
        onPointerUp={event => {
          const start = gesture.current;
          gesture.current = null;
          if (!start || !hasPages) return;
          const x = event.clientX - start.x;
          const y = event.clientY - start.y;
          if (Math.abs(x) >= 35 && Math.abs(x) > Math.abs(y)) {
            suppressClick.current = true;
            move((x < 0) !== reversed ? 1 : -1);
          }
        }}
        onClickCapture={event => {
          if (!suppressClick.current || event.detail === 0) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        {sliding ? (
          <div className="builder-carousel-track" data-reversed={reversed} style={{
            transform: `translate3d(calc(${distance} * (100% + var(--carousel-gap))), 0, 0)`,
            transition: snap ? "none" : `transform ${settings.duration}ms ${easing[settings.easing]}`,
          }}>
            {trackPages.map((page, slot) => {
              const active = slot === index + Number(clones);
              return <div key={slot - Number(clones)} className="builder-carousel-page" data-stagger={active || undefined}
                inert={!active} aria-hidden={!active || undefined}>
                {page.map(item => <div key={item.id}>{render(item)}</div>)}
              </div>;
            })}
          </div>
        ) : <div className="builder-carousel-layers">
          <AnimatePresence initial={false} mode={layered ? "sync" : "wait"}>
            <TransitionPage key={index} reduced={reduced} zoom={zoom} duration={duration} ease={settings.easing}>
              {pages[index]?.map(item => <div key={item.id}>{render(item)}</div>)}
            </TransitionPage>
          </AnimatePresence>
        </div>}
      </div>
      {hasPages && settings.dots && <div className="builder-carousel-dots" role="group" aria-label="Slide pages">
        {Array.from({ length: pageCount }, (_, page) => (
          <button type="button" key={page} aria-label={`Go to slide ${page + 1}`} aria-current={index === page ? "true" : undefined}
            onClick={() => setPosition({ index: page, edge: 0 })}><span /></button>
        ))}
      </div>}
      {!items.length && <p className="builder-empty">There are no items in this carousel.</p>}
    </div>
  );
}

