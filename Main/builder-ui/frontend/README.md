# Lumora frontend

The complete frontend for Lumora (an AI-powered, no-code website builder): customer app, visual editor, onboarding and the super-admin panel. Every screen follows the mockups in `../images/` and runs on **sample data** (Ivy & Gold Jewellery), so it works without a backend.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Open `/` for a list of every screen. Other commands: `pnpm build`, `pnpm lint`, `npx tsc --noEmit`.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind v4 plus the design-token classes from the mockups (`src/app/globals.css`), Zustand + Immer (editor state), dnd-kit (drag and drop), lucide-react (icons).

## Screens → routes

| Area | Routes | Mockups |
|---|---|---|
| Auth | `/signup`, `/login` (with 2-step code) | 43, 44 |
| Onboarding | `/onboarding`, `/onboarding/business`, `/onboarding/category`, `/onboarding/templates`, `/onboarding/preview`, `/onboarding/content` | 11, 12, 13, 03, 14, 15 |
| Visual editor | `/editor` (use `#pages` or `#ai` to open a panel), `/preview` | 01, 02, 24–27, 45–53, 57, 58 |
| Customer dashboard | `/dashboard`, `/websites`, `/templates`, `/products`, `/collections`, `/media`, `/blog`, `/enquiries`, `/seo`, `/domains`, `/publishing`, `/analytics`, `/billing`, `/settings` | 04–08, 16–23, 54, 55 |
| Super admin | `/admin`, `/admin/users`, `/admin/websites`, `/admin/templates`, `/admin/categories`, `/admin/page-templates`, `/admin/sections`, `/admin/components`, `/admin/media`, `/admin/subscriptions`, `/admin/payments`, `/admin/ai-usage`, `/admin/publishing`, `/admin/domains`, `/admin/tickets`, `/admin/settings` | 09, 28–42 |

## Visual editor components

The editor components use the names from `EDITOR_REDESIGN_PROMPT.md`:

| Component | File |
|---|---|
| `VisualEditor` | `src/editor/VisualEditor.tsx` (toolbar, icon bar, bottom bar, keyboard shortcuts) |
| Canvas | `src/editor/Canvas.tsx` (selection, section toolbar, device frames, zoom) |
| `SectionsPanel` | `src/editor/panels/SectionsPanel.tsx` |
| `SectionLibraryPanel` | `src/editor/panels/SectionLibraryPanel.tsx` (inline tab + Add Section modal) |
| `PagesPanel` (+ `PageSettings`) | `src/editor/panels/PagesPanel.tsx` |
| `AddPageModal` | `src/editor/panels/AddPageModal.tsx` |
| `MenuEditor` (+ `MenuItemSettings`) | `src/editor/panels/MenuEditor.tsx` |
| `AppearanceGroup` | `src/editor/panels/AppearanceGroup.tsx` |
| `SiteDesignForm` | `src/editor/panels/SiteDesignForm.tsx` |
| `StylesDesignTab` | `src/editor/panels/StylesDesignTab.tsx` |
| `UiTab` (Content + Advanced) | `src/editor/panels/UiTab.tsx` |
| AI Assistant, Publish flow, Preview | `AIPanel.tsx`, `PublishFlow.tsx`, `PreviewMode.tsx` |
| Widgets, Products, Media, Settings, Home panels | `src/editor/panels/OtherPanels.tsx` |

### How the editor works

- **One document, one store.** `src/editor/store.ts` holds the website (`SiteDoc`: pages → sections, theme, menus, settings). Every change goes through `edit()`, which records undo history (100 steps, Ctrl+Z / Ctrl+Shift+Z) and triggers autosave. Until an API exists, the draft is kept in `localStorage`, so a refresh never loses work.
- **Component registry.** `src/editor/registry.ts` lists every section type with its name, icon, group, default content and **editable fields**. The right panel (`UiTab`) is generated from those fields, so it never shows raw tag names. Smart fields (`type: "linked"`) appear as blue "linked" rows.
- **Renderer.** `src/editor/blocks/SiteBlocks.tsx` renders each section for the canvas, the preview, the template preview and the admin section library, so they always match. Theme colours, fonts and button shape are applied with CSS variables (`siteVars`).
- **Smart pages.** The Product Details and Blog Post pages are single templates whose sections read product and blog data.
- **AI never overwrites content.** Every AI result is a suggestion with Apply / Regenerate / Dismiss. Apply counts as one undo step.

## Connecting a backend

Everything that needs a server is marked `TODO(api)`:

- `src/editor/store.ts`: autosave → `PATCH /websites/:id/draft`; load the draft instead of `seedDoc()`.
- `src/editor/PublishFlow.tsx`: `POST /websites/:id/publish` with streamed progress.
- `src/editor/panels/AddPageModal.tsx`: `POST /websites/:id/pages`.
- `src/lib/ai.ts`: replace the canned suggestions with `POST /ai/suggest` (Claude on the server).
- `src/app/onboarding/content/page.tsx`: stream AI page generation.
- `src/lib/mock.ts`: products, posts, enquiries, media and similar lists → API calls.
- Auth pages (`src/app/(auth)/*`): wire to your auth provider.

## Folder layout

```
src/
  app/
    (auth)/        signup, login
    (app)/         customer dashboard (sidebar layout)
    admin/         super admin (dark sidebar layout)
    onboarding/    5-step setup wizard
    editor/        visual editor route
    preview/       full-screen draft preview
  components/
    ui/            Icon, Jewel (placeholder photos), primitives (Btn, Toggle, Seg, Modal, DataTable, …)
    shell/         customer + admin sidebars and top bar
    charts.tsx, Wizard.tsx, TemplateGallery.tsx, admin.tsx
  editor/          store, types, registry, seed, blocks, panels
  lib/             mock data, AI stub
```
