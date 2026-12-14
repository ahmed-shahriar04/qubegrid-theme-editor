import { Redo2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeEditor } from "@/state/theme-editor-state";

export function HistoryControls() {
  const { canUndo, canRedo, undo, redo } = useThemeEditor();

  return (
    <div className="history-controls" role="group" aria-label="Theme history">
      <span className="history-action">
        <Button type="button" size="icon-sm" variant="outline" disabled={!canUndo}
          aria-label="Undo" aria-keyshortcuts="Control+Z Meta+Z" onClick={undo}>
          <Undo2 size={16} aria-hidden="true" />
        </Button>
        <span className="history-tooltip" role="tooltip">Undo</span>
      </span>
      <span className="history-action">
        <Button type="button" size="icon-sm" variant="outline" disabled={!canRedo}
          aria-label="Redo" aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z Control+Y" onClick={redo}>
          <Redo2 size={16} aria-hidden="true" />
        </Button>
        <span className="history-tooltip" role="tooltip">Redo</span>
      </span>
    </div>
  );
}

