import { ChoiceSetting, ColorSetting, TextSetting, ToggleSetting } from "./settings-fields";

type FieldValue<T> = { label: string; value: T; onChange: (value: T) => void };

type SettingField<T extends string> =
  | ({ type: "text" | "textarea" | "color" } & FieldValue<string>)
  | ({ type: "url"; validateUrl: (url: string) => unknown } & FieldValue<string>)
  | ({ type: "select"; options: readonly T[] } & FieldValue<T>)
  | ({ type: "switch" } & FieldValue<boolean>);

export function SettingsForm<T extends string>({ fields }: { fields: readonly SettingField<T>[] }) {
  return fields.map(field => {
    const { label } = field;
    switch (field.type) {
      case "text":
      case "textarea":
        return <TextSetting key={label} label={label} value={field.value} onChange={field.onChange} multiline={field.type === "textarea"} />;
      case "url":
        return <TextSetting key={label} label={label} value={field.value} onChange={field.onChange} validateUrl={field.validateUrl} />;
      case "color":
        return <ColorSetting key={label} label={label} value={field.value} onChange={field.onChange} />;
      case "select":
        return <ChoiceSetting key={label} label={label} value={field.value} onChange={field.onChange} options={field.options} />;
      case "switch":
        return <ToggleSetting key={label} label={label} checked={field.value} onChange={field.onChange} />;
    }
  });
}

