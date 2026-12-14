# QubeGrid Theme Editor

A visual storefront builder for the Urban Studio sample shop. Edit the storefront, preview it at desktop and mobile widths, and save the draft in the current browser.

**Live demo** · Pending deployment

## Builder features

- Edit the storefront identity, colors, typography, buttons, spacing, and width. Customize the fixed header and footer, including navigation links, logos, contact information, and the announcement bar.
- Add, duplicate, hide, remove, and reorder sections from **General → Storefront sections**. Each instance has its own content, layout, and animation. The Hero and Featured Products sidebar shortcuts open the first instance of their type.
- Choose from Hero Banner, Featured Products, Slideshow, Product Carousel, Image Gallery, Image with Text, Rich Text, Promotional Banner, Testimonials, FAQ Accordion, Newsletter Form Preview, and Spacer or Divider.
- Use an image URL or choose a local image. Galleries and slides have editable order, alt text, fit, position, aspect ratio, corners, and overlays. Slideshows and product carousels can loop and autoplay, with manual controls and reduced-motion support.
- Replay section animations or open an explicit preview for the selected loading style. Loading previews have no effect on application startup.
- The collapsible sidebar and light or dark dashboard appearance are saved separately from the storefront. Desktop settings and preview panes scroll independently.

## Run locally

The application uses Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, dnd-kit, Lucide, and self-hosted Inter. Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Production checks

```sh
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

Use the Next.js preset and Node.js 24.x on Vercel. The default build settings work without environment variables or a custom output directory.

## Architecture and saving

- [Editor components](src/components/editor) render the dashboard, settings panels, and responsive preview. Editor preferences and the selected section are UI state.
- [Theme and section types](src/types) define a discriminated union of typed section configurations. [Settings components](src/components/settings) reuse typed fields, image controls, and accessible sortable lists. [Storefront components](src/components/storefront) use scoped CSS custom properties and a shared carousel.
- [State and persistence](src/state) keep the theme draft and saved snapshot in a React Context and reducer. The draft contains one ordered section list. Save Changes writes it to `qubegrid.theme.v2`. The reader validates saved data, migrates the earlier `qubegrid.theme.v1` format, and falls back to defaults if neither snapshot is usable.
- History records up to 50 edits, groups text-entry changes, and may retain fewer entries for drafts with many large image replacements. Save failures leave the draft intact. Reset restores defaults in the editor after confirmation. Save to keep those defaults after reloading.

## Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Undo | Ctrl/Cmd + Z |
| Redo | Ctrl/Cmd + Shift + Z or Ctrl + Y |
| Reorder | Focus the handle, press Space, use the arrow keys, then press Space to drop or Escape to cancel |
| Carousel navigation | Focus a carousel control and use Left or Right |

Text fields retain native editing shortcuts.

## Limitations

- The catalog is mock data. The newsletter form only demonstrates the interaction and does not send or store email addresses.
- Settings and selected images are browser-local, and history resets on reload. Local images are limited to 1 MiB per file and count toward the browser storage quota. Optional URL images depend on their hosts.
- Rich Text supports paragraphs and bullet lists with a heading and optional call to action. The storefront favicon appears in the preview toolbar and does not change the editor tab icon.
- No backend, credentials, or external API are needed.
