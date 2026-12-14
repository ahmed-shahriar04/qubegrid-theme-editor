import { useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { readableInk } from "@/lib/storefront-colors";
import { imageUrl } from "@/lib/theme-values";
import { storefrontLink } from "@/lib/storefront-links";
import type { ThemeConfig } from "@/types/theme";

export function StoreLogo({ url, name, width = 144 }: { url: string; name: string; width?: number }) {
  const [failedSource, setFailedSource] = useState<string>();
  if (failedSource === url) return name;

  return <Image className="store-logo" src={url} alt={name} width={width} height={Math.round(width / 4)}
    style={{ width, height: Math.round(width / 4) }} unoptimized referrerPolicy="no-referrer" onError={() => setFailedSource(url)} />;
}

export function StorefrontHeader({ header, name, description, tagline, anchors, primary, surface }: {
  header: ThemeConfig["header"];
  name: string;
  description: string;
  tagline: string;
  anchors: readonly string[];
  primary: string;
  surface: string;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  const drawerId = useId();
  const [open, setOpen] = useState(false);
  const logo = header.logoUpload?.dataUrl ?? imageUrl(header.logoUrl);
  const links = header.navigation.filter(item => item.label.trim());
  const background = header.background || surface;
  const announcementBackground = header.announcementBackground || primary;
  const style = {
    "--header-background": background,
    "--header-ink": header.text || header.background ? readableInk(background, header.text || primary) : undefined,
    "--header-height": `${header.height}px`,
    "--header-spacing": `${header.spacing}px`,
    "--announcement-background": announcementBackground,
    "--announcement-ink": readableInk(announcementBackground, header.announcementText || "#FFFFFF"),
  } as CSSProperties;

  function renderLinks(mobile = false) {
    return links.map(item => {
      const link = storefrontLink(item.url, anchors);
      return link ? <a key={item.id} {...link} onClick={mobile ? () => drawer.current?.close() : undefined}>
        {item.label}{mobile && <ArrowUpRight size={15} aria-hidden="true" />}
      </a> : <span key={item.id}>{item.label}</span>;
    });
  }

  return (
    <header className="builder-header" data-sticky={header.sticky || undefined} style={style}>
      {header.showAnnouncement && header.announcement.trim() && (
        <div className="store-announcement">
          <span key={header.announcementMotion ? "animate" : "plain"} data-animated={header.announcementMotion || undefined}>{header.announcement}</span>
        </div>
      )}
      <div className="store-header" data-alignment={header.logoAlignment}>
        {links.length > 0 && (
          <button type="button" className="store-menu-trigger" aria-label="Store menu" aria-expanded={open} aria-controls={drawerId}
            onClick={() => { drawer.current?.showModal(); setOpen(true); }}>
            <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
        <a className="store-wordmark" href="#storefront-home" title={description || undefined}>
          {logo ? <StoreLogo url={logo} name={name} width={header.logoWidth} /> : name}
          {tagline.trim() && <span className="builder-tagline">{tagline}</span>}
        </a>
        {links.length > 0 && <nav className="store-nav" aria-label="Storefront">{renderLinks()}</nav>}
      </div>
      <dialog ref={drawer} id={drawerId} className="store-nav-drawer" aria-label="Store navigation" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        <div className="store-nav-drawer-content">
          <div className="store-nav-drawer-heading">
            <span className="store-wordmark">{name}</span>
            <button type="button" aria-label="Close store menu" onClick={() => drawer.current?.close()}><X size={21} /></button>
          </div>
          <nav aria-label="Mobile storefront">{renderLinks(true)}</nav>
        </div>
      </dialog>
    </header>
  );
}

