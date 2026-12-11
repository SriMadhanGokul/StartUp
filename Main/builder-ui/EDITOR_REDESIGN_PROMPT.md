# Prompt: Replace the Visual Editor UI (Lumora)

> Give this file, plus the images and files listed in section 1, to the developer or AI coding agent doing the work.

---

## Task

You are a senior front-end engineer. **Completely replace the UI of our existing Visual Editor page** and these 10 components:

`VisualEditor` · `SectionsPanel` · `SectionLibraryPanel` · `PagesPanel` · `AddPageModal` · `MenuEditor` · `AppearanceGroup` · `SiteDesignForm` · `StylesDesignTab` · `UiTab`

The new UI must match the attached mockups. **Keep the existing logic and data.** Keep the component names, file locations, exported props, store/state actions, API calls and data shapes, so the rest of the app keeps working. Replace the markup, layout, styling and UX copy. Where the new design needs a behaviour that doesn't exist yet (for example drag-to-nest in the menu), add it without breaking current data.

The mockups use sample data (“Ivy & Gold Jewellery”). Our real editor shows the customer's own website (for example “Tiffin & Co.”). Copy the **layout, components, spacing and wording style**, not the sample content.

---

## 1. Files to share with this prompt

### Required images (in `builder-ui/images/`)
| Image | Used for |
|---|---|
| **01**-editor.png | `VisualEditor` main layout, `SectionsPanel`, Content tab, selection toolbar, inline AI suggestion, bottom bar |
| **02**-pages.png | `PagesPanel` (cards, status, groups, 3-dot menu, page settings) |
| **24**-editor-style.png | `AppearanceGroup` / `SiteDesignForm` (left Design panel) and `StylesDesignTab` (right Style tab) |
| **25**-editor-mobile.png | Mobile device preview + data-linked fields for smart pages |
| **27**-editor-publish.png | Publish dialog, publishing progress, success modal, delete confirmation |
| **45**-editor-advanced.png | Advanced tab (device visibility, per-device layout, section link, custom code) and `SectionsPanel` hidden/device badges |
| **46**-editor-tablet.png | Tablet device preview + compact `PagesPanel` list |
| **47**-editor-add-section.png | `SectionLibraryPanel` (section library / Add Section) |
| **52**-editor-blog-post.png | `SectionsPanel` for smart templates (Blog Post / Product Details) |
| **57**-editor-add-page.png | `AddPageModal` |
| **58**-editor-menu.png | `MenuEditor` (main menu and footer tabs, nested items, item settings) |

### Recommended images
| Image | Why |
|---|---|
| **26**-editor-ai.png | AI Assistant panel that opens from the toolbar |
| **53**-preview-terms.png | Full-screen Preview mode (the Preview button) |
| **48**, **49**, **50**, **51** | Widgets, Products, Media and Settings rail panels. Not in scope, but they show how every left panel should look, so the whole rail stays consistent |

### Required code files (exact design values)
- `builder-ui/common.css`: design tokens (colours, radius, shadows, buttons, inputs, toggles, pills, segmented control)
- `builder-ui/editor.css`: editor layout sizes (toolbar 56px, rail 68px, left panel 268–310px, right panel 304px, bottom bar 38px, selection styles)
- The HTML source of each required image (`builder-ui/01-editor.html`, `02-pages.html`, `24-…`, `25-…`, `27-…`, `45-…`, `46-…`, `47-…`, `52-…`, `57-…`, `58-…`) plus `eshell.js` (toolbar, rail and bottom bar markup). Open these in a browser to inspect exact spacing and copy.

---

## 2. Design system (from `common.css`)

- Primary violet `#7C3AED` (hover `#6D28D9`), soft violet `#F3EEFF` / `#FAF8FF`, borders `#ECEAF2` / `#E2DFEB`, text `#16122B` / `#3C3756` / muted `#6E6A85`, canvas background `#F3F1F9` with a 16px dot grid.
- Font: Plus Jakarta Sans (or Inter if the app already uses it). Sizes: 13px body, 12px labels, 11px hints, 15–16px panel titles.
- Radius 10px (buttons, inputs), 12px (cards, rows), 16–20px (modals). Shadows are subtle (see tokens).
- Icons: Lucide outline, 1.8 stroke, 14–19px. **Every section, page and menu item gets a type icon.** No empty square placeholders.
- Status pills: Published (green), Draft (amber), Hidden / Not in menu (grey), Smart / Auto (violet), Linked data (blue).
- Use existing shared UI primitives if the app has them; otherwise build Button, IconButton, Input, Textarea, Select, Toggle, Segmented, Tabs, Pill, Tooltip, DropdownMenu, Modal, ConfirmDialog and Toast to match `common.css`.

---

## 3. Component specs

### 3.1 `VisualEditor` (images 01, 25, 46, 27, 53)
- **Layout:** top toolbar (56px) · icon rail (68px) · left panel · canvas · right properties panel (304px) · bottom bar (38px). Nothing should overlap or get cut off at 1280×720 and above.
- **Top toolbar:**
  - Left: logo, then the website switcher (site name + “Draft · address”).
  - Centre: device segmented control (Desktop / Tablet / Mobile), divider, Undo, Redo, zoom (“Fit 57%” dropdown).
  - Right: AI Assistant (button with a gradient border), Save Draft, Preview, Publish Website (primary).
- **Rail:** Home, Pages, Sections, Design, Widgets, Products, Media, then Settings and Help pinned to the bottom. Active item: violet tint with violet icon and label (image 01).
- **Canvas:**
  - The site renders inside a white frame with radius 12px and a soft shadow.
  - Hover shows a dashed violet outline.
  - Selected shows a 2px solid violet outline, a tag at the top-left (icon + friendly section name) and a **compact icon toolbar** at the top-right **inside** the section: move up, move down, duplicate, AI, hide, delete, each with a tooltip.
  - **The toolbar must never cover the site's header or menu.** Our current text toolbar (“Section Edit ↑ ↓ Duplicate Hide Delete”) sits on top of the site's search bar. Replace it.
- **Device preview:** Desktop fills the frame. Tablet uses a 768px device frame (image 46). Mobile uses a 390px phone frame (image 25). The selection still works inside the frames.
- **Editor-only hints on the canvas,** such as our current orange “Not linked to a product” labels: make them small, quiet pills that are never published and never cover headings.
- **Bottom bar:**
  - Left: autosave status (“Saving…” → green cloud icon “All changes saved · just now”, or “Offline, will retry”). Our current “Ready” text is replaced by this.
  - Centre: breadcrumb (“Home › Hero Banner › Main heading”).
  - Right: View Live Site, Publish Website.
- **Publish flow (image 27):** checklist dialog → progress → success modal with the live address, Copy and View Live Site. Delete actions use the confirm style from image 27.
- **Preview button:** opens full-screen preview mode (image 53) with a dark top bar: Back to editor, “Preview · draft” badge, device switch, Share preview link, Publish.

### 3.2 `SectionsPanel` (images 01, 45, 52)
- Header: “Sections” + “On this page · drag to reorder”. Page selector card (“Editing page · Home” with chevron).
- Tabs **On this page / Library** (we already have these; keep them, styled as a segmented control). Library opens `SectionLibraryPanel`.
- **Section rows (36px):** drag handle · type icon in a 24px tinted square · friendly name · visibility eye (or a 3-dot menu on the selected row).
  - Selected row: violet border and tint.
  - Hidden row: muted text plus a “Hidden” pill and a crossed eye.
  - Device-limited row: a pill such as “Desktop only” (image 45).
- **Names:** show a short, readable name, for example “Hero banner” or “Shop by meal”, with the section type as the icon. Our current rows read “Product grid: Shop …” and get cut off. Fix this. If a name is long, truncate it with a tooltip that shows the full name.
- **Row menu (3-dot):** Rename, Duplicate, Move up, Move down, Hide, Show on devices…, Delete (with confirmation).
- **Footer:** dashed “+ Add section” button (violet). Below it, the Tip card must be fully visible. Ours is currently cut off.
- **Smart templates (image 52):** show a “Previewing with [product/post]” picker above the list and an info card that explains the template is reused.

### 3.3 `SectionLibraryPanel` (image 47)
- Can open inside the left panel (Library tab) **or** as the large picker modal shown in image 47. Both use the same content.
- Category list with counts (Suggested, Hero banners, About & story, Products, Testimonials, Gallery, FAQ, Contact & forms, Newsletter, Features, Blank / custom). Search box. “Describe it to AI” button.
- Cards: a visual thumbnail already styled with the site's theme colours, name, one-line description and an **Add** button. Selected card has a violet ring.
- Footer text: “Section will be added below [selected section]”.
- Keep our existing library data and insert logic; only the presentation changes.

### 3.4 `PagesPanel` (images 02, 46)
- Header: “Pages” + count + primary “Add Page” button (opens `AddPageModal`).
- Groups: **Main menu**, **Footer only**, **Smart templates** (Product Details, Blog Post, with an “Auto” pill and “Used by N products”).
- **Page card:** drag handle · small page thumbnail · name (Home also gets a small home icon) · status pill (Published / Draft / Not in menu) · 3-dot menu.
- **3-dot menu:** Edit page, Rename, Duplicate, Hide from menu, SEO settings, divider, Delete page (red, with confirmation).
- Clicking a page switches the canvas to that page without leaving the editor.
- **Right panel when a page is selected (image 02):** Page name, Page address (prefix shown greyed), toggles for Show on website / Show in main menu / Show in footer, Google preview card, “Edit SEO settings” button.
- Add a **“Menus”** entry point (tab or link) that opens `MenuEditor`.

### 3.5 `AddPageModal` (image 57)
- Title “Add a new page” and subtitle.
- A 4×2 grid of page types: Contact, About / Story, Gallery, FAQ, Collection, Text / Policy, Blank page, Create with AI. Each has a mini preview, and the selected one has a violet ring with a tick.
- Page name input. Page address is generated automatically from the name and can be edited, with the hint “Created automatically from the name.”
- Toggles: Show in main menu (with “Added after …”), Show in footer, Fill with AI text.
- Footer: “The page is saved as a draft until you publish” · Cancel · Create page.
- Validation: name is required; the address must be unique (show a friendly inline error). Show a loading state on the button while the page is being created.

### 3.6 `MenuEditor` (image 58)
- Segmented tabs: Pages · **Main menu** · Footer.
- Menu items as rows: drag handle · type icon · label · type text on the right (Page / Collection / Blog / Web link).
- **Nesting:** drag an item onto another item to make a dropdown (child rows are indented). A violet drop line shows where the item will land. Dragging a child to the left moves it back to the top level.
- “+ Add menu item” dashed button. The tip card explains dragging.
- **Right panel for the selected item:**
  - Label
  - Links to: segmented Page / Collection / Product / Web link, then a picker
  - Show dropdown toggle
  - Open in a new tab toggle
  - Highlight as button toggle
  - Menu style: Centred / Left / Burger
  - Delete icon in the header
- The canvas highlights the site header with a “Header & Menu” tag and shows the dropdown open as a live preview.

### 3.7 `AppearanceGroup` and `SiteDesignForm` (image 24, left panel)
- Panel title “Design” · “Changes apply to the whole website”.
- **Colour theme:** palette rows with 4 overlapping colour dots, a name, and a tick on the active row. Below them, “+ Create my own colours”.
- **Fonts:** font-pair cards, each previewed in its own font, with a one-line description.
- **Buttons:** Square / Rounded / Pill previews, with an outline on the active one.
- Keep every field our current forms already have. Group them under the small uppercase group labels shown in the image (COLOUR THEME, FONTS, BUTTONS, …). Put rarely used fields under an “Advanced” collapsible.
- If `SiteDesignForm` also holds site-wide settings (site name, favicon, languages, cookie notice), lay those out like image 51.

### 3.8 `StylesDesignTab` (image 24, right panel, Style tab)
- **Background:** segmented Colour / Image / Video, then theme colour swatches (active one ringed) and “+”. Hint: “Colours come from your theme so everything matches.”
- **Text alignment:** 3 icon buttons in a segmented control.
- **Space above & below:** slider with Small / Medium / Large labels.
- **Heading size:** S / M / L / XL.
- **Image corners:** Square / Soft / Arch option cards.
- **Thin border below section:** toggle.
- Changes apply to the canvas immediately and create undo steps.

### 3.9 `UiTab` (Content tab of the right panel: images 01, 25, 52; Advanced tab: image 45)
- Panel header: type icon, friendly section name, “Home page · Section 2 of 10”, and a 3-dot menu. Tabs: **Content · Style · Advanced** (Style = `StylesDesignTab`).
- **Generate friendly fields** from the section's editable properties:
  - Text fields with labels and short hints
  - Rich description textarea
  - Image thumbnails with “+” to add or replace
  - Button rows (style dot · label · link target · chevron)
  - Link picker
  - Toggles
- **Never show raw tag or element names.** Our current panel shows “section”, “<section>”, a grid of chips that just say “image”, and the message “This element has no text or image fields.” Replace all of that:
  - Images appear as real thumbnails with a name.
  - If a section truly has nothing to edit, show a friendly empty state: “This section only has style options” with a button that opens the Style tab.
- **AI on text fields:** a “Write with AI” link. The suggestion appears as a card with Apply / Regenerate / Dismiss and never overwrites text on its own (image 01).
- **Data-linked fields** (smart pages): blue “linked” rows with a link icon, plus a note: “These come from each product automatically. Edit them in Products.” (images 25, 52).
- **Advanced tab (image 45):**
  - Info note: “Optional settings. Most people never need these.”
  - Show on: Desktop / Tablet / Mobile cards
  - Collapsible “Layout on each device” (items per row)
  - Section settings: section link name with the URL prefix, fade-in toggle
  - SEO (collapsed)
  - Custom code (collapsed, with a “For experts” pill)

---

## 4. Behaviour that must keep working (or be added)

- Selecting a section on the canvas selects it in `SectionsPanel`, and the other way round.
- Drag-and-drop reordering for sections, pages and menu items (dnd-kit or our current library), with keyboard support.
- Undo/redo for every change (Ctrl+Z / Ctrl+Shift+Z), including AI Apply as a single step.
- Autosave with visible status. No work is ever lost on refresh.
- Every destructive action (delete section, page or menu item) asks for confirmation and can be undone.
- Loading skeletons while panels load, empty states, and success toasts (“Page created”, “Section added”).
- Tooltips on every icon-only button.
- All labels in plain language. No technical terms in the customer UI.

---

## 5. Out of scope

Do **not** change the published site renderer, section components on the site itself, backend APIs or the data model, unless a field is needed for the new UI. If one is, list it in the pull request description.

---

## 6. How to work

1. **Audit first:** for each of the 10 components, list its file, props, state/store usage and API calls in `docs/editor-redesign-audit.md`.
2. Build or confirm the shared UI primitives that match `common.css`.
3. Rebuild the components in this order: `VisualEditor` shell → `SectionsPanel` → `UiTab` (Content/Advanced) → `StylesDesignTab` → `AppearanceGroup` / `SiteDesignForm` → `PagesPanel` → `AddPageModal` → `MenuEditor` → `SectionLibraryPanel`.
4. After each component, take a screenshot at 1440×810 and put it next to the matching mockup in the pull request.
5. Test: existing unit tests pass. Add Playwright tests for: select a section, edit text, reorder sections, add a section from the library, add a page, nest a menu item, change the theme colour, switch devices, undo/redo, and publish.

## 7. Done when

- [ ] All 10 components visually match images 01, 02, 24, 25, 27, 45, 46, 47, 52, 57, 58 at 1440×810 (spacing, colours, typography, icons, states).
- [ ] No raw HTML tag names or meaningless “image” chips anywhere in the panels.
- [ ] Section, page and menu names are readable, with icons; nothing is cut off or overlapping (selection toolbar, tip card).
- [ ] Existing editor features and data still work; no API changes without a note.
- [ ] Desktop / Tablet / Mobile previews, undo/redo, autosave and publish all work.
- [ ] Lint, type-check and tests pass.
