# QubeGrid Theme Editor

A browser-local visual builder for Urban Studio, a sample fashion storefront. Edit a theme, inspect the embedded desktop or mobile preview, or open **Live Preview** to see the current draft in a full-width tab.

**Live demo** · [Existing deployment](https://qubegrid-theme-customizer.netlify.app). Phase 4.7 is prepared locally.

## Builder features

- The five settings categories are General, Header, Hero Section, Featured Products, and Footer. Edit store identity, colors, typography, buttons, spacing, navigation, and fixed header and footer content.
- Open **General → Storefront sections** to add, duplicate, hide, remove, and reorder section instances. The Hero and Featured Products shortcuts open the first instance of their type.
- The default storefront includes an editorial slideshow, category and collection galleries, trending and new-arrival grids, promotional imagery, product and brand carousels, testimonials, a social gallery, newsletter, FAQ, and a multi-column footer.
- The 27-product catalog powers configurable grids and carousels. Card settings control image ratio, radius, hover effects, shadows, secondary imagery, badges, actions, columns, and spacing. Product details include a photo gallery, color, size, quantity, and an in-memory wishlist.
- Carousels support horizontal sliding in either direction, fade, crossfade, zoom, and configurable timing. They support touch swipe, keyboard navigation, optional looping and autoplay, pause controls, and reduced motion. Use **Replay carousel animation** to see the selected transition.
- Use a URL or a local file for section images. Image controls include alt text, fit, position, aspect ratio, radius, and overlay. Slides and multi-image galleries can be reordered.
- Replay section animations from settings, or open a loading preview for Spinner, Brand logo, Progress indicator, Pulse, or Skeleton preview. Set loading appearance to None to disable the sample.
- The collapsible sidebar and dashboard light or dark appearance are saved independently of the storefront. Desktop settings and the embedded preview scroll independently.

## Run locally

The stack is Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, dnd-kit, Lucide, and locally hosted Inter. Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the editor or [localhost:3000/preview](http://localhost:3000/preview) for the standalone storefront.

### Production and hosting

```sh
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

Use the framework defaults for Next.js on Netlify or Vercel with Node.js 24.x. The app needs no environment variables, custom redirects, or export directory. The production build emits both editor and preview routes. After publishing, check direct navigation to /preview, refreshing that route, and opening a linked draft preview from the editor. [Netlify Next.js guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)

## Architecture and saving

- [Editor components](src/components/editor) render the toolbar, navigation, settings panels, and embedded preview. [Settings components](src/components/settings) reuse typed fields, image controls, and accessible sortable collections.
- [Theme and section interfaces](src/types) define the available settings. The [storefront](src/components/storefront) renders those settings in both previews and uses scoped CSS custom properties for theme colors and layout.
- [Theme state](src/state) uses React Context and a reducer with a draft, a saved snapshot, and history. Save Changes writes the ordered section list and settings to qubegrid.theme.v2 in localStorage. The reader validates saved values and migrates qubegrid.theme.v1. Undo and Redo keep a bounded history for the current editor session. Reset restores defaults in the draft after confirmation.
- [Full preview](src/app/preview) uses a same-origin BroadcastChannel associated with the editor that opened it. The editor sends unsaved snapshots and replay events without writing either to browser storage. Direct visits and linked previews without a responding editor start with the saved theme or defaults.
- Product details, carousel positions, animation playback, and wishlist selections are storefront UI state. They do not enter editor history or change the saved theme.

## Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Undo | Ctrl/Cmd + Z |
| Redo | Ctrl/Cmd + Shift + Z or Ctrl + Y |
| Reorder | Focus a handle, press Space, move with the arrow keys, then press Space to drop or Escape to cancel |
| Carousel navigation | Focus a carousel control and press Left or Right |
| Close product details or the storefront mobile menu | Escape |

Text fields retain native editing shortcuts.

## Limitations

- Theme settings and selected images stay in the current browser. Local images are limited to 1 MiB per file and count toward the storage quota. Save failures keep the draft available for retry. URL images depend on their hosts.
- Live draft updates require BroadcastChannel and a same-origin editor tab. The standalone tab retains its last received snapshot until refreshed or reconnected.
- The catalog, variants, and wishlist are frontend demonstrations. Wishlist selections reset when their storefront unmounts. The newsletter preview stores and sends no addresses. No backend or external API is required.
- Product detail images include alternate crops of the same original photography. Catalog and campaign images are bundled locally. The studio editorial photograph is sourced from Pexels. [Studio photograph](https://www.pexels.com/photo/hanged-clothes-on-a-clothes-rack-4641825/) · [Pexels license](https://www.pexels.com/license/)
