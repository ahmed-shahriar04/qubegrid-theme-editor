import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { Upload } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { imageAccept, readLocalImage } from "@/lib/local-image";
import type { LocalImage } from "@/types/theme";

export function LocalImageSetting({ label, image, onChange }: {
  label: string;
  image: LocalImage | null;
  onChange: (image: LocalImage | null) => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const latestRequest = useRef(0);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => { latestRequest.current += 1; };
  }, []);

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const request = ++latestRequest.current;
    setError("");
    try {
      const selected = await readLocalImage(file);
      if (request === latestRequest.current) onChange(selected);
    } catch (error) {
      if (request === latestRequest.current) {
        setError(error instanceof Error ? error.message : "This image could not be opened.");
      }
    }
  }

  function removeImage() {
    latestRequest.current += 1;
    setError("");
    onChange(null);
    input.current?.focus();
  }

  return (
    <div className="setting-field">
      {image && <p className="local-image-name">{image.name}</p>}
      <div className="local-image-actions">
        <div className="local-image-input">
          <input ref={input} id={id} className="sr-only" type="file" accept={imageAccept}
            aria-describedby={`${id}-help`} onChange={chooseImage} />
          <label htmlFor={id} className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Upload size={14} aria-hidden="true" />{image ? "Replace" : "Choose"} {label}
          </label>
        </div>
        {image && <Button type="button" variant="ghost" size="sm" aria-label={`Remove ${label}`} onClick={removeImage}>Remove</Button>}
      </div>
      <p className="setting-hint" id={`${id}-help`}>PNG, JPEG, WebP, GIF, or AVIF up to 1 MiB. A local image takes precedence over the URL.</p>
      {error && <p className="setting-error" role="alert">{error}</p>}
    </div>
  );
}

