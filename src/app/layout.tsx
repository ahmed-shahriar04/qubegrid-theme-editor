import type { Metadata } from "next";
import { initializeEditorPreferences } from "@/lib/editor-preferences";
import "@fontsource-variable/inter";
import "./globals.css";
import "./editor.css";
import "./storefront.css";

export const metadata: Metadata = {
  title: "QubeGrid Theme Editor",
  description: "Customize the Urban Studio storefront and preview your theme on desktop and mobile.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeEditorPreferences }} /></head>
      <body>{children}</body>
    </html>
  );
}
