import { useStorefrontReducedMotion } from "@/hooks/use-storefront-reduced-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { CarouselOptions } from "@/types/store-section";

export function Carousel<T extends { id: string }>({ label, items, settings, perView = 1, render }: {
  label: string; items: T[]; settings: CarouselOptions; perView?: number; render: (item: T) => ReactNode;
}) {
  const reduced = useStorefrontReducedMotion();
  const region = useRef<HTMLDivElement>(null);
  const [availableColumns, setAvailableColumns] = useState(1);
  const [position, setPosition] = useState({ index: 0, direction: 1 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const columns = Math.min(perView, availableColumns);
  const pageCount = Math.ceil(items.length / columns);
  const index = Math.min(position.index, Math.max(0, pageCount - 1));
  const hasPages = pageCount > 1;
  const canPlay = settings.autoplay && !reduced && hasPages;
  const atEnd = !settings.loop && index === pageCount - 1;
  const running = canPlay && !hovered && !focused && !paused && !atEnd;

  useEffect(() => {
    const node = region.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setAvailableColumns(width >= 760 ? 3 : width >= 460 ? 2 : 1);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setPosition({ index: index === pageCount - 1 ? 0 : index + 1, direction: 1 });
    }, settings.interval * 1000);
    return () => window.clearTimeout(timer);
  }, [index, pageCount, running, settings.interval]);

  function move(direction: -1 | 1) {
    if (!hasPages) return;
    const target = index + direction;
    const next = settings.loop ? (target + pageCount) % pageCount : Math.max(0, Math.min(pageCount - 1, target));
    setPosition({ index: next, direction });
  }

  const slideStyle = settings.transition === "Slide" && !reduced;
  const cards = items.slice(index * columns, (index + 1) * columns);
  const showArrows = settings.arrows || !settings.dots;

  return (
    <div ref={region} className="builder-carousel" role="region" aria-roledescription="carousel" aria-label={label}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={event => {
        if (!hasPages || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      {hasPages && <div className="builder-carousel-controls">
        {canPlay && <button type="button" aria-label={atEnd ? "Restart autoplay" : paused ? "Resume autoplay" : "Pause autoplay"}
          onClick={() => {
            if (atEnd) setPosition({ index: 0, direction: 1 });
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
            move(x < 0 ? 1 : -1);
          }
        }}
        onClickCapture={event => {
          if (!suppressClick.current || event.detail === 0) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={index} className="builder-carousel-page" data-stagger style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            initial={reduced ? false : { opacity: 0, x: slideStyle ? 18 * position.direction : 0 }}
            animate={{ opacity: 1, x: 0 }} exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.16 }}>
            {cards.map(item => <div key={item.id}>{render(item)}</div>)}
          </motion.div>
        </AnimatePresence>
      </div>
      {hasPages && settings.dots && <div className="builder-carousel-dots" role="group" aria-label="Slide pages">
        {Array.from({ length: pageCount }, (_, page) => (
          <button type="button" key={page} aria-label={`Go to slide ${page + 1}`} aria-current={index === page ? "true" : undefined}
            onClick={() => setPosition({ index: page, direction: page < index ? -1 : 1 })}><span /></button>
        ))}
      </div>}
      {!items.length && <p className="builder-empty">There are no items in this carousel.</p>}
    </div>
  );
}

