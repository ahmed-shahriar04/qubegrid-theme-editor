
# QubeGrid Theme Editor

A modern, interactive eCommerce theme customization interface built for the QubeGrid Frontend Developer Technical Assessment.

The application allows users to visually customize Urban Studio, a sample fashion and lifestyle storefront, through a responsive dashboard with real-time preview, dynamic section management, customizable animations, and browser-local persistence.

## Live Demo

- **Live Application:** https://qubegrid-theme-customizer.netlify.app
- **GitHub Repository:** https://github.com/ahmed-shahriar04/qubegrid-theme-editor

---

## Core Features

### Theme Customization

The editor provides five primary customization categories:

- **General:** Store identity, theme colors, typography, button styles, layout, and spacing.
- **Header:** Logo management, navigation items, announcement bar, and header appearance.
- **Hero Section:** Headings, descriptions, images, buttons, layouts, and visibility.
- **Featured Products:** Product selection, display count, grid layout, card appearance, and visibility.
- **Footer:** Description, copyright, social links, quick links, and footer appearance.

All customization changes are reflected instantly in the storefront preview without refreshing the page.

### Live Storefront Preview

- Real-time theme updates.
- Responsive desktop and mobile preview modes.
- Full-width standalone storefront preview.
- Live synchronization of unsaved theme changes between editor and preview tabs.
- Independent scrolling for the settings panel and storefront preview.
- Dynamic theme colors using scoped CSS custom properties.

### Dynamic Section Builder

Users can manage storefront sections through **General → Storefront Sections**.

- Add new sections.
- Edit existing sections.
- Duplicate sections.
- Remove sections.
- Show or hide sections.
- Reorder sections using drag-and-drop.
- Create multiple instances of the same section type.

Header and Footer remain in their natural positions while their content and appearance remain customizable.

---

## Storefront Sections

The default Urban Studio storefront includes:

- Announcement Bar
- Responsive Header and Navigation
- Editorial Hero Slideshow
- Shop by Category
- Trending Products
- New Arrivals
- Promotional Banners
- Featured Collections
- Product Carousel
- Image with Text
- Testimonials
- Brand Carousel
- Social Image Gallery
- Newsletter Preview
- FAQ Accordion
- Multi-column Footer

Applicable sections support customizable content, images, colors, spacing, layout, visibility, and animations.

---

## Advanced Features

### Interactive Product Catalog

The storefront includes a mock catalog of 27 fashion and lifestyle products.

Product cards support:

- Customizable image aspect ratios.
- Secondary image reveal.
- Hover animations and shadows.
- Adjustable border radius.
- Product badges.
- Configurable grid columns and spacing.
- Quick product details.
- In-memory wishlist interactions.

Product details include image galleries, descriptions, prices, color selection, size selection, and quantity controls.

### Slideshow and Carousel

The reusable carousel system supports:

- Right-to-left sliding.
- Left-to-right sliding.
- Fade transitions.
- Crossfade transitions.
- Zoom transitions.
- Configurable animation duration and timing.
- Optional autoplay and looping.
- Navigation controls.
- Touch swipe gestures.
- Keyboard navigation.
- Accessible pause controls.
- Reduced-motion support.

The **Replay Carousel Animation** control allows users to preview the selected transition directly from the editor.

### Image Management

Applicable sections support:

- Image URLs.
- Local image selection.
- Image replacement and removal.
- Alternative text.
- Image fit and position.
- Aspect ratio.
- Border radius.
- Overlay customization.
- Image and slide reordering.

Local images are validated before being added to the theme configuration.

### Animation Customization

Storefront animations can be configured and replayed directly from the editor.

Loading appearance previews include:

- Spinner
- Brand Logo
- Progress Indicator
- Pulse
- Skeleton
- None

Loading previews do not introduce artificial delays into the actual application.

### Dashboard Appearance

- Light and Dark modes.
- Animated collapsible navigation sidebar.
- Icon-only and expanded navigation layouts.
- Responsive mobile settings drawer.
- Smooth scrolling and interface transitions.
- Independently persisted dashboard preferences.

Dashboard appearance remains separate from the customizable storefront theme.

---

## Bonus Challenges

All six optional challenges from the technical assessment are implemented.

| Bonus Challenge | Status |
| --- | --- |
| Undo and Redo functionality | Implemented |
| Drag-and-drop section reordering | Implemented |
| Local image upload preview | Implemented |
| Reusable dynamic form renderer | Implemented |
| Smooth preview mode transitions | Implemented |
| Confirmation dialog before discarding changes | Implemented |

---

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js App Router | Application framework and routing |
| React | Component-based user interface |
| TypeScript | Type-safe configuration and state management |
| Tailwind CSS | Responsive styling |
| shadcn/ui | Reusable interface components |
| Framer Motion | Animations and transitions |
| dnd-kit | Accessible drag-and-drop interactions |
| Lucide React | Interface icons |
| React Context API | Shared theme state |
| useReducer | Theme updates and history management |
| CSS Custom Properties | Dynamic storefront styling |
| localStorage | Browser-local persistence |
| BroadcastChannel | Live preview synchronization |
| Inter | Dashboard typography |
| Netlify | Hosting and deployment |

No backend, database, authentication service, or external API is required.

---

## Project Structure

```text
qubegrid-theme-editor/
├── public/
├── src/
│   ├── app/
│   │   └── preview/
│   ├── components/
│   │   ├── editor/
│   │   ├── settings/
│   │   └── storefront/
│   ├── data/
│   ├── state/
│   └── types/
├── package.json
├── package-lock.json
└── README.md
```

### Component Architecture

The application separates editor controls, storefront presentation, theme configuration, and state management into focused modules.

| Module | Responsibility |
| --- | --- |
| Editor | Dashboard layout, toolbar, navigation, and preview controls |
| Settings | Typed form fields, section controls, and image management |
| Storefront | Reusable storefront sections and product components |
| Data | Default theme configuration and mock product catalog |
| State | Theme reducer, history, persistence, and preview synchronization |
| Types | TypeScript interfaces and section configuration models |

The embedded preview and standalone storefront reuse the same storefront components, avoiding duplicate rendering implementations.

---

## State Management

The application uses React Context and a typed reducer to maintain a centralized theme configuration.

The state architecture separates:

- Current theme draft.
- Saved theme snapshot.
- Undo and Redo history.
- Editor navigation and appearance preferences.
- Temporary storefront interaction state.

```mermaid
flowchart TD
    A[Customization Controls] --> B[Theme Reducer]
    B --> C[Theme Context]
    C --> D[Embedded Live Preview]
    C --> E[Scoped CSS Variables]
    C --> F[BroadcastChannel]
    F --> G[Standalone Preview]
    C --> H[Save Changes]
    H --> I[localStorage]
```

### Theme Updates

Customization controls dispatch typed actions to the reducer. Storefront components consume the updated configuration and re-render immediately.

### Undo and Redo

A bounded history of up to 50 entries is maintained during the current editor session.

Theme edits, section operations, and reset actions can be reversed without affecting unrelated dashboard preferences.

### Saving and Persistence

The current draft is saved to browser storage when the user selects **Save Changes**.

The application:

- Uses the versioned `qubegrid.theme.v2` storage key.
- Validates previously saved configurations.
- Supports migration from `qubegrid.theme.v1`.
- Handles malformed storage data.
- Provides feedback when saving fails.
- Preserves the current draft after a storage quota error.

Reset restores the default theme after confirmation. The restored configuration can then be saved.

### Full Preview Synchronization

The standalone `/preview` route uses a same-origin BroadcastChannel to receive unsaved theme snapshots and animation replay events from its associated editor tab.

Temporary preview updates do not overwrite the permanently saved theme.

Direct visits without a connected editor load the saved theme or the default configuration.

---

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/ahmed-shahriar04/qubegrid-theme-editor.git
```

Navigate to the project directory:

```bash
cd qubegrid-theme-editor
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the application:

| Route | Description |
| --- | --- |
| http://localhost:3000 | Theme customization dashboard |
| http://localhost:3000/preview | Standalone storefront preview |

---

## Production Build

Run the following commands to verify and build the application:

```bash
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

The production build includes both the editor and standalone preview routes.

---

## Deployment

The application is hosted on Netlify.

**Live URL:** https://qubegrid-theme-customizer.netlify.app

The project uses the standard Next.js framework configuration and requires no environment variables, custom redirects, or static export directory.

For deployment documentation, refer to the [Netlify Next.js Guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

---

## Keyboard Shortcuts

| Action | Shortcut |
| --- | --- |
| Undo | Ctrl/Cmd + Z |
| Redo | Ctrl/Cmd + Shift + Z |
| Alternative Redo | Ctrl + Y |
| Start section reordering | Focus drag handle and press Space |
| Move selected section | Arrow keys |
| Drop selected section | Space |
| Cancel reordering | Escape |
| Carousel navigation | Left / Right arrow keys |
| Close product details | Escape |
| Close storefront mobile menu | Escape |

Text fields retain their native editing shortcuts.

---

## Accessibility and Responsive Design

The application includes:

- Responsive dashboard and storefront layouts.
- Keyboard-accessible navigation and controls.
- Accessible form labels and dialogs.
- Visible focus indicators.
- Mouse, touch, and keyboard drag-and-drop.
- Accessible carousel navigation and pause controls.
- Reduced-motion support.
- Image alternative text configuration.
- Light and dark dashboard appearances.

---

## Known Limitations

- Theme configurations and selected images are stored locally in the current browser.
- Local images are limited to 1 MiB per file and count toward the browser storage quota.
- Undo and Redo history resets when the editor reloads.
- External image URLs depend on the availability of their hosts.
- Live draft synchronization requires BroadcastChannel and a same-origin editor tab.
- The standalone preview retains its last received snapshot until refreshed or reconnected.
- Product catalog, variants, and wishlist interactions are frontend demonstrations.
- Wishlist selections reset when the storefront unmounts.
- The newsletter preview does not store or send email addresses.
- Some product gallery images use alternate crops of the original photography.

These limitations reflect the frontend-only scope of the technical assessment.

---

## Image Credits

Catalog and campaign images are bundled locally.

The studio editorial photograph is sourced from Pexels.

- [Studio Editorial Photograph](https://www.pexels.com/photo/hanged-clothes-on-a-clothes-rack-4641825/)
- [Pexels License](https://www.pexels.com/license/)

---

## Author

**Shahriar Ahmed Riaz**

Frontend & MERN Stack Developer  
B.Sc. in Computer Science and Engineering  
United International University, Dhaka, Bangladesh

- **Portfolio:** https://shahriarahmedriaz.netlify.app
- **GitHub:** https://github.com/ahmed-shahriar04
- **LinkedIn:** https://www.linkedin.com/in/shahriarahmedriaz
- **Email:** shahriarahmedriaz04@gmail.com

---

Developed as part of the QubeGrid Frontend Developer Technical Assessment.
