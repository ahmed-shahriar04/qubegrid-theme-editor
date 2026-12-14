import type { Metadata } from "next";
import { FullStorefront } from "./full-storefront";

export const metadata: Metadata = {
  title: "Urban Studio | Storefront Preview",
  description: "Preview the Urban Studio storefront.",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return <FullStorefront />;
}

