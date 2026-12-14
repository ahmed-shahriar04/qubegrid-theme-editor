import { useId, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ColorSetting } from "./settings-fields";

export function SettingsGroup({ label, children }: { label: string; children: ReactNode }) {
  return <details className="builder-settings-group"><summary>{label}</summary><div className="settings-group">{children}</div></details>;
}

export function NumberSetting({ label, value, min, max, onChange }: {
  label: string; value: number; min: number; max: number; onChange: (value: number) => void;
}) {
  const id = useId();
  const [input, setInput] = useState<string | null>(null);
  return (
    <div className="setting-field">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" data-theme-edit="" min={min} max={max} value={input ?? value} onBlur={() => setInput(null)}
        onChange={event => {
          setInput(event.target.value);
          const next = event.target.valueAsNumber;
          if (Number.isInteger(next) && next >= min && next <= max) onChange(next);
        }} />
    </div>
  );
}

export function OptionalColor({ label, value, fallback, onChange }: {
  label: string; value: string; fallback: string; onChange: (value: string) => void;
}) {
  return (
    <div className="builder-optional-color">
      <ColorSetting label={label} value={value || fallback} onChange={onChange} />
      {value && <Button type="button" variant="ghost" size="sm" aria-label={`Use default ${label.toLowerCase()}`} onClick={() => onChange("")}>Default</Button>}
    </div>
  );
}

