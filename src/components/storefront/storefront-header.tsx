import { useState, type CSSProperties } from "react";
import { readableInk } from "@/lib/storefront-colors";
import Image from "next/image";
import { Menu } from "lucide-react";
import { imageUrl } from "@/lib/theme-values";
import { storefrontLink } from "@/lib/storefront-links";
import type { ThemeConfig } from "@/types/theme";

export function StoreLogo({ url, name, width = 144 }: { url: string; name: string; width?: number }) {
  const [failedSource, setFailedSource] = useState<string>();
  if (failedSource === url) return name;

  return <Image className="store-logo" src={url} alt={name} width={width} height={Math.round(width / 4)} style={{ width, height: Math.round(width / 4) }}
    unoptimized referrerPolicy="no-referrer" onError={() => setFailedSource(url)} />;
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
  const logo = header.logoUpload?.dataUrl ?? imageUrl(header.logoUrl);
  const links = header.navigation.flatMap(item => {
    const label = item.label.trim();
    if (!label) return [];
    const link = storefrontLink(item.url, anchors);
    if (!link) return [<span key={item.id}>{label}</span>];

    return [<a key={item.id} {...link} onClick={event => {
      const menu = event.currentTarget.closest("details");
      if (menu) {
        menu.open = false;
        menu.querySelector("summary")?.focus({ preventScroll: true });
      }
    }}>{label}</a>];
  });

  const background = header.background || surface;
  const announcementBackground = header.announcementBackground || primary;
  const style = {
    "--header-background": header.background || (header.sticky ? surface : undefined),
    "--header-ink": header.text || header.background ? readableInk(background, header.text || primary) : undefined,
    "--header-height": `${header.height}px`,
    "--header-spacing": `${header.spacing}px`,
    "--announcement-background": announcementBackground,
    "--announcement-ink": readableInk(announcementBackground, header.announcementText || "#FFFFFF"),
  } as CSSProperties;

  return (
    <header className="builder-header" data-sticky={header.sticky || undefined} style={style}>
      {header.showAnnouncement && header.announcement.trim() && <div className="store-announcement"><span key={header.announcementMotion ? "animate" : "plain"} data-animated={header.announcementMotion || undefined}>{header.announcement}</span></div>}
      <div className="store-header" data-alignment={header.logoAlignment}>
        {links.length > 0 && (
          <details className="store-mobile-menu" onKeyDown={event => {
            if (event.key !== "Escape" || !event.currentTarget.open) return;
            event.preventDefault();
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }}>
            <summary aria-label="Store menu"><Menu size={19} aria-hidden="true" /></summary>
            <nav aria-label="Mobile storefront">{links}</nav>
          </details>
        )}
        <a className="store-wordmark" href="#storefront-home" title={description || undefined}>
          {logo ? <StoreLogo url={logo} name={name} width={header.logoWidth} /> : name}
          {tagline.trim() && <span className="builder-tagline">{tagline}</span>}
        </a>
        {links.length > 0 && <nav className="store-nav" aria-label="Storefront">{links}</nav>}
      </div>
    </header>
  );
}

