import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { normalizeHex } from "@/lib/theme-values";

interface TextSettingProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  validateUrl?: (url: string) => unknown;
}

export function TextSetting({ label, value, onChange, multiline, validateUrl }: TextSettingProps) {
  const id = useId();
  const invalid = Boolean(validateUrl && value.trim() && !validateUrl(value));

  return (
    <div className="setting-field">
      <Label htmlFor={id}>{label}</Label>
      {multiline
        ? <Textarea data-theme-edit="" id={id} value={value} onChange={event => onChange(event.target.value)} rows={3} />
        : <Input data-theme-edit="" id={id} value={value} onChange={event => onChange(event.target.value)}
            inputMode={validateUrl ? "url" : undefined} spellCheck={validateUrl ? false : undefined}
            aria-invalid={invalid} aria-describedby={invalid ? `${id}-help` : undefined} />}
      {invalid && <p className="setting-error" id={`${id}-help`}>Enter a supported URL.</p>}
    </div>
  );
}

export function ColorSetting({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  const [hexInput, setHexInput] = useState<string | null>(null);
  const invalid = hexInput !== null && !normalizeHex(hexInput);

  return (
    <div className="setting-field">
      <Label htmlFor={id}>{label}</Label>
      <div className="color-setting">
        <input data-theme-edit="" type="color" aria-label={`${label} picker`} value={value}
          onChange={event => {
            setHexInput(null);
            onChange(event.target.value.toUpperCase());
          }} />
        <input data-theme-edit="" id={id} className="hex-input" value={hexInput ?? value} spellCheck={false}
          aria-invalid={invalid} aria-describedby={invalid ? `${id}-help` : undefined}
          onChange={event => {
            const input = event.target.value;
            const hex = normalizeHex(input);
            setHexInput(input);
            if (hex) onChange(hex);
          }}
          onBlur={() => setHexInput(null)} />
      </div>
      {invalid && <p className="setting-error" id={`${id}-help`}>Use 3 or 6 HEX digits.</p>}
    </div>
  );
}

export function ChoiceSetting<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div className="setting-field">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={selected => { if (selected !== null) onChange(selected); }}>
        <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
        <SelectContent>{options.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}

export function ToggleSetting({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  const id = useId();
  return (
    <div className="toggle-setting">
      <Label htmlFor={id}>{label}</Label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

