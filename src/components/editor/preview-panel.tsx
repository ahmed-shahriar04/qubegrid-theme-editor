import { useState } from "react";
import Image from "next/image";
import { imageUrl } from "@/lib/theme-values";
import { useThemeEditor } from "@/state/theme-editor-state";
import { Eye, Monitor, Smartphone } from "lucide-react";
import { Storefront } from "@/components/storefront/storefront";
import type { PreviewMode } from "@/types/theme";

export function PreviewPanel({ mode, onModeChange }: { mode: PreviewMode; onModeChange: (mode: PreviewMode) => void }) {
  const { theme } = useThemeEditor();
  const favicon = imageUrl(theme.general.faviconUrl);
  const [failed, setFailed] = useState<string>();
  return (
    <section className="preview-panel" aria-labelledby="preview-title">
      <div className="preview-toolbar">
        <div className="preview-heading">{favicon && favicon !== failed
          ? <Image src={favicon} width={18} height={18} alt="Storefront favicon preview" unoptimized referrerPolicy="no-referrer" onError={() => setFailed(favicon)} />
          : <Eye size={18} aria-hidden="true" />}<h2 id="preview-title">Storefront preview</h2></div>
        <div className="preview-modes" role="group" aria-label="Preview device">
          <button type="button" aria-label="Desktop preview" aria-pressed={mode === "desktop"} onClick={() => onModeChange("desktop")} title="Desktop preview">
            <Monitor size={16} /><span>Desktop</span>
          </button>
          <button type="button" aria-label="Mobile preview" aria-pressed={mode === "mobile"} onClick={() => onModeChange("mobile")} title="Mobile preview">
            <Smartphone size={16} /><span>Mobile</span>
          </button>
        </div>
      </div>
      <div className="preview-stage" role="region" aria-label="Preview workspace" tabIndex={0}>
        <div className="preview-frame" data-mode={mode}><Storefront theme={theme} /></div>
      </div>
    </section>
  );
}

