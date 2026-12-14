import { useRef } from "react";
import { ExternalLink, Moon, RotateCcw, Save, Sun } from "lucide-react";
import { useLivePreview } from "@/hooks/use-live-preview";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useThemeEditor } from "@/state/theme-editor-state";
import { HistoryControls } from "./history-controls";

export function EditorHeader({ dark, onAppearanceChange }: { dark: boolean; onAppearanceChange: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const confirmedReset = useRef(false);
  const { theme, canReset, dirty, feedback, save, reset } = useThemeEditor();
  const openLivePreview = useLivePreview(theme);

  return (
    <header className="editor-header">
      <div className="editor-heading">
        <p>QubeGrid</p>
        <h1 ref={heading} tabIndex={-1}>Theme Editor</h1>
      </div>
      <div className="editor-actions">
        <span className="editor-status" role="status">{feedback || (dirty ? "Unsaved changes" : "")}</span>
        <Button type="button" variant="outline" size="icon-sm" className="appearance-toggle"
          aria-label="Dark mode" aria-pressed={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onAppearanceChange}>
          <Moon className="appearance-moon" aria-hidden="true" />
          <Sun className="appearance-sun" aria-hidden="true" />
        </Button>
        <HistoryControls />
        <Dialog onOpenChange={open => { if (open) confirmedReset.current = false; }}>
          <DialogTrigger render={<Button type="button" variant="outline" data-variant="outline" disabled={!canReset} aria-label="Reset" />}>
            <RotateCcw size={15} /><span className="reset-label">Reset</span>
          </DialogTrigger>
          <DialogContent className="reset-dialog" showCloseButton={false}
            finalFocus={() => confirmedReset.current ? heading.current : true}>
            <DialogHeader>
              <DialogTitle>Reset theme?</DialogTitle>
              <DialogDescription>Restore the default theme in the preview. Select Save Changes to keep the defaults after reloading.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <DialogClose render={<Button type="button" onClick={() => { confirmedReset.current = true; reset(); }} />}>Reset theme</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button type="button" variant="secondary" className="live-preview-button" onClick={openLivePreview}
          aria-label="Live Preview" title="Open live storefront preview in a new tab">
          <ExternalLink size={15} aria-hidden="true" /><span>Live Preview</span>
        </Button>
        <Button type="button" data-variant="default" disabled={!dirty} onClick={save} aria-label="Save Changes">
          <Save size={15} /><span className="save-label">Save Changes</span><span className="save-label-short">Save</span>
        </Button>
      </div>
    </header>
  );
}

