import type { CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import { readableInk } from "@/lib/storefront-colors";
import { externalPreviewLink, storefrontLink } from "@/lib/storefront-links";
import { imageUrl, webUrl } from "@/lib/theme-values";
import type { ThemeConfig } from "@/types/theme";
import { StoreLogo } from "./storefront-header";

export function StorefrontFooter({ footer, name, anchors, defaultInk }: {
  footer: ThemeConfig["footer"]; name: string; anchors: readonly string[]; defaultInk: string;
}) {
  const logo = footer.logoUpload?.dataUrl ?? imageUrl(footer.logoUrl);
  const socials = footer.socials.flatMap(item => {
    const href = webUrl(item.url);
    return href && item.label.trim() ? [{ ...item, href }] : [];
  });
  const links = footer.links.flatMap(item => {
    const link = storefrontLink(item.url, anchors);
    return link && item.label.trim() ? [{ ...item, link }] : [];
  });
  const ink = footer.text || defaultInk;
  const style = {
    "--footer-background": footer.background || undefined,
    "--footer-ink": footer.background || footer.text ? readableInk(footer.background || "#F5EFE6", ink) : undefined,
    "--footer-columns": footer.columns,
  } as CSSProperties;

  return (
    <footer id="about" className="store-footer builder-footer" data-layout={footer.layout} style={style}>
      <div>
        <p className="store-wordmark">{logo ? <StoreLogo url={logo} name={name} /> : name}</p>
        {footer.description.trim() && <p>{footer.description}</p>}
        {socials.length > 0 && <nav className="store-socials" aria-label="Social media">
          {socials.map(item => <a key={item.id} href={item.href} {...externalPreviewLink}>{item.label}</a>)}
        </nav>}
      </div>
      {links.length > 0 && <nav className="builder-footer-links" aria-label="Quick links">
        {links.map(item => <a key={item.id} {...item.link}>{item.label}</a>)}
      </nav>}
      {(footer.email.trim() || footer.phone.trim() || footer.address.trim()) && <address>
        {footer.email.trim() && <p>{footer.email}</p>}
        {footer.phone.trim() && <p>{footer.phone}</p>}
        {footer.address.trim() && <p>{footer.address}</p>}
      </address>}
      {(footer.copyright.trim() || footer.backToTop) && <div className="builder-footer-end">
        {footer.copyright.trim() && <small>{footer.copyright}</small>}
        {footer.backToTop && <a href="#storefront-home"><ArrowUp size={14} aria-hidden="true" /> Back to top</a>}
      </div>}
    </footer>
  );
}

