# Master Development Prompt: Lumora, an AI-Powered No-Code Website Builder

> Paste this whole document into your AI coding agent (Claude Code, Cursor, etc.) or hand it to your development team. Attach or point to the `builder-ui/images/` folder. Those 56 images are the **source of truth for the UI**, and `builder-ui/*.html` + `common.css` contain the exact design tokens.

---

## 0. Your role and how to work

Act as a senior full-stack engineer and product architect. Build **Lumora**, a production-ready, multi-tenant SaaS that lets non-technical people create, edit, publish and manage websites (like Wix/Shopify, but much simpler).

Rules for how you work:

1. **Match the mockups.** Before building any screen, open its image (listed in section 3) and reproduce the layout, spacing, copy and states as closely as possible. When an image and this document disagree, follow the image for visuals and this document for behaviour.
2. **Build in phases** (section 12). Finish each phase completely: working code, migrations, seed data, tests, before starting the next. At the end of every phase, run the app and verify the screens against the images.
3. **Beginner-first language.** Never show technical words to customers (no "DNS record", "slug", "schema", "deploy" in the customer app unless explained in plain words). Admin screens may be technical.
4. **Never let AI silently change user content.** Every AI output is a *suggestion* with Apply / Regenerate / Dismiss.
5. Ask me only when a decision is truly blocking. Otherwise choose sensible defaults, write them down in `docs/DECISIONS.md`, and continue.

---

## 1. Product summary

| Area | Who uses it | What it does |
|---|---|---|
| **Customer app** | Business owners | Sign up, enter business details, pick a category and template, let AI fill content, manage products, blog, media, enquiries, SEO, domains, billing, analytics |
| **Visual editor** | Business owners | Three-panel live editor: pages, sections, Content/Style/Advanced properties, desktop/tablet/mobile preview, autosave, undo/redo, publish |
| **Published sites** | Their visitors | Fast, SEO-friendly, mobile-first websites served on `name.lumora.site` or a custom domain with free SSL |
| **Super admin** | Lumora staff | Users, websites, templates, categories, page templates, section & component library, media, plans, payments, AI cost, publishing, domains, support, platform settings |

The sample business used everywhere in the mockups is **Ivy & Gold Jewellery** (Jaipur). Use it as seed/demo data.

---

## 2. Tech stack (use these unless there is a strong reason not to)

- **Monorepo:** pnpm + Turborepo
  - `apps/web`: customer app + editor + admin (Next.js 15 App Router, React 19, TypeScript strict)
  - `apps/renderer`: published-site renderer (Next.js, static generation + ISR, multi-tenant by hostname)
  - `packages/ui`: design system (Tailwind CSS + shadcn/ui + Lucide icons)
  - `packages/blocks`: the **component registry** (section & element React components + their settings schemas)
  - `packages/schema`: Zod schemas for templates, pages, sections, products, plus shared types
  - `packages/db`: Prisma + PostgreSQL
  - `packages/ai`: AI service wrapper
- **Database:** PostgreSQL (Neon/Supabase/RDS) via Prisma. Redis (Upstash) for queues, rate limits and the editor's presence/locks.
- **Auth:** Auth.js (email magic link, Google, phone OTP) with role-based access: `owner`, `editor`, `viewer` per workspace, plus `super_admin`, `support`, `finance` platform roles.
- **Storage & images:** S3-compatible bucket (Cloudflare R2 / AWS S3) + an image CDN that auto-resizes, converts to WebP/AVIF and compresses.
- **Editor state:** Zustand + Immer with a command/patch history for undo/redo. Autosave = debounced (1.5 s) patch sync to the server.
- **Drag and drop:** dnd-kit.
- **Rich text:** Tiptap (limited toolbar: bold, italic, link, lists, headings).
- **Background jobs:** BullMQ (or Inngest) for publishing builds, image processing, domain checks, SSL renewals, AI batch jobs and emails.
- **Publishing / hosting:** Published sites are snapshots rendered by `apps/renderer` and cached on a CDN (Vercel or Cloudflare). Custom domains + automatic SSL through the hosting provider's domains API (Vercel Domains API, or Cloudflare for SaaS custom hostnames).
- **Payments:** Stripe (global) and Razorpay (India) behind a `PaymentProvider` interface. Subscriptions, invoices, webhooks, dunning.
- **AI:** Anthropic Claude API through `packages/ai`. Use `claude-sonnet-5-5` by default for writing, `claude-haiku-5-5` for cheap/fast tasks (alt text, short suggestions, classification), `claude-opus-5-5` for full-site generation and page reviews. Stream responses. Track tokens and cost on every call.
- **Email:** Resend (or Postmark) with React Email templates.
- **Analytics for customer sites:** privacy-friendly first-party event collection (page views, sources, devices, cities) stored in ClickHouse or Postgres partitioned tables.
- **Quality:** ESLint, Prettier, Vitest (unit), Playwright (end-to-end + visual comparison against the mockups), Storybook for `packages/ui` and `packages/blocks`.
- **Observability:** Sentry + OpenTelemetry logs.

---

## 3. Screen inventory (the images)

All images live in `builder-ui/images/`. The HTML source next to each one (`builder-ui/NN-name.html`) shows the exact markup, copy and tokens.

### Visual editor
| # | Image | Screen |
|---|---|---|
| 01 | `01-editor.png` | **Main editor**: Sections panel, live canvas with selected Hero, Content tab, inline AI suggestion, autosave bar |
| 02 | `02-pages.png` | **Pages panel**: page cards, status, 3-dot menu, Main menu / Footer only / Smart templates groups, page settings |
| 24 | `24-editor-style.png` | **Design panel + Style tab**: theme colours, fonts, button shape, background, alignment, spacing, corners |
| 25 | `25-editor-mobile.png` | **Mobile preview** of the Product Details smart template with data-bound fields |
| 26 | `26-editor-ai.png` | **AI Assistant panel**: quick actions, chat, preview-on-canvas, Apply / Regenerate / Discard |
| 27 | `27-editor-publish.png` | **Publish dialog**, publishing progress, success modal, delete confirmation |

### Onboarding
| # | Image | Screen |
|---|---|---|
| 11 | `11-create-website.png` | Create New Website (Build with AI / Pick a template / Copy a website) |
| 12 | `12-business-info.png` | Step 1: Business information with live preview |
| 13 | `13-categories.png` | Step 2: Website categories with AI match |
| 03 | `03-templates.png` | Step 3: Template Gallery (filters, search, Free/Premium) |
| 14 | `14-template-preview.png` | Template Preview (desktop + mobile, pages, features, colour styles) |
| 15 | `15-content-setup.png` | Step 4: AI Website Content Setup (review each page) |

### Customer dashboard
| # | Image | Screen |
|---|---|---|
| 04 | `04-dashboard.png` | Dashboard overview |
| 16 | `16-my-websites.png` | My Websites |
| 05 | `05-products.png` | Products list + edit drawer |
| 17 | `17-collections.png` | Collections (manual + automatic rules) |
| 06 | `06-media.png` | Media Library |
| 18 | `18-blog.png` | Blog Management |
| 19 | `19-enquiries.png` | Contact Enquiries inbox with AI reply |
| 07 | `07-seo.png` | SEO Settings with score and Google preview |
| 20 | `20-domains.png` | Domain Management (search/buy/connect) |
| 08 | `08-publishing.png` | Publishing dashboard (status, DNS, verification, SSL, history) |
| 21 | `21-analytics.png` | Analytics |
| 22 | `22-billing.png` | Subscription & Billing |
| 23 | `23-account-settings.png` | Account Settings (profile, team, notifications, 2-step sign-in) |

### Super admin
| # | Image | Screen |
|---|---|---|
| 09 | `09-admin.png` | Admin Dashboard |
| 28 | `28-admin-users.png` | User Management |
| 29 | `29-admin-websites.png` | Website Management + moderation |
| 30 | `30-admin-templates.png` | Template Management (schema view, validation, versions) |
| 31 | `31-admin-categories.png` | Category Management |
| 32 | `32-admin-page-templates.png` | Page Template Management |
| 33 | `33-admin-section-library.png` | Section Library |
| 34 | `34-admin-component-library.png` | Component Library (registry + settings schema) |
| 35 | `35-admin-media.png` | Media Management |
| 36 | `36-admin-subscriptions.png` | Subscription Management (plans + limits) |
| 37 | `37-admin-payments.png` | Payment Management |
| 38 | `38-admin-ai-usage.png` | AI Usage & Cost (budget, safety) |
| 39 | `39-admin-publishing.png` | Publishing Management (build queue) |
| 40 | `40-admin-domains.png` | Domain Management (DNS/SSL health) |
| 41 | `41-admin-tickets.png` | Support Tickets |
| 42 | `42-admin-settings.png` | Platform Settings |

### Sign-up, extra editor states, page designs, empty & mobile states
| # | Image | Screen |
|---|---|---|
| 43 | `43-signup.png` | Sign up (Google, phone, email + password strength) |
| 44 | `44-login.png` | Log in + 6-digit two-step code |
| 45 | `45-editor-advanced.png` | Editor **Advanced tab** (device visibility, per-device layout, section link, custom code) on the **Blog** page |
| 46 | `46-editor-tablet.png` | **Tablet preview** of the **Shop / Collections** page + page settings |
| 47 | `47-editor-add-section.png` | **Add Section** picker (categories, suggested sections, AI) |
| 48 | `48-editor-widgets.png` | **Widgets** panel (drag a Google Map) on the **Contact Us** page |
| 49 | `49-editor-products.png` | **Products** panel with quick edit on the **Product Details** page (desktop) |
| 50 | `50-editor-media.png` | **Media** panel (my photos / free stock / AI) on the **Gallery** page |
| 51 | `51-editor-settings.png` | **Website settings** panel + cookie notice on the **Privacy Policy** page |
| 52 | `52-editor-blog-post.png` | **Blog Post** smart template with data-bound fields |
| 53 | `53-preview-terms.png` | Full-screen **Preview mode** showing the **Terms & Conditions** page |
| 54 | `54-empty-products.png` | Empty state: no products yet (3 ways to add) |
| 55 | `55-empty-enquiries.png` | Empty state: no enquiries yet (tips to get more) |
| 56 | `56-mobile-views.png` | Mobile app views: dashboard, products, quick edit, enquiries |

### Flow
| # | Image | Screen |
|---|---|---|
| 10 | `10-workflow.png` | **Complete platform workflow.** Implement every arrow in this diagram. |

---

## 4. Design system

Recreate these tokens in `packages/ui` (Tailwind theme + CSS variables). Values come from `builder-ui/common.css`.

```css
--primary: #7C3AED;  --primary-600: #6D28D9;  --primary-700: #5B21B6;
--primary-50: #FAF8FF; --primary-100: #F3EEFF; --primary-200: #E9DFFF; --primary-300: #D6C4FF;
--ink: #16122B; --ink-2: #3C3756; --muted: #6E6A85; --muted-2: #9A97AE;
--border: #ECEAF2; --border-2: #E2DFEB; --bg: #FAF9FE; --surface: #FFFFFF;
--success: #16A34A / bg #E9F9EF;  --warning: #D97706 / bg #FEF4E2;
--danger: #DC2626 / bg #FDECEC;   --info: #2563EB / bg #EAF1FF;
--radius: 12px; --radius-lg: 16px; --radius-btn: 10px;
--shadow: 0 1px 2px rgba(22,18,43,.04), 0 2px 8px rgba(22,18,43,.04);
--shadow-lg: 0 8px 28px rgba(40,20,90,.10);
Font: "Plus Jakarta Sans" (UI). Icons: Lucide, 1.8 stroke, 16px default.
Admin sidebar: dark #16122B with violet active state.
```

Build these shared components first (all visible in the images): Button (primary, secondary, soft, ghost, icon, sm), Input, Textarea, Select, Toggle, Checkbox, Segmented control, Tabs, Pill/Badge (success, warning, danger, info, violet, grey), Card, Stat card, Table with filters + pagination, Drawer, Modal, Confirm dialog, Toast, Empty state, Skeleton loader, Progress bar, Stepper (onboarding), Tooltip, Avatar, Dropdown menu, App sidebar (customer + admin variants), Top bar with search (Ctrl K), AI button with gradient border, AI suggestion card.

Responsive: dashboard and admin must work down to 768px (sidebar collapses to icons, then a drawer). The editor is desktop/tablet-first. On phones, show a simplified "quick edit" mode (edit text, photos, products) plus a "best on a larger screen" note.

---

## 5. Architecture and core data model

### 5.1 Multi-tenancy
`Workspace` (one business account) → many `Website`s → many `Page`s. Every query is scoped by `workspaceId`. Enforce this in a data-access layer and with Postgres Row-Level Security.

### 5.2 Main entities (Prisma)
```
User, Account, Session, Workspace, Membership(role)
Website(id, workspaceId, name, subdomain, status[draft|live|suspended], categoryId,
        templateId, templateVersion, themeJson, businessInfoJson, publishedVersionId)
Page(id, websiteId, type, title, path, status[draft|published], isHidden,
     showInMenu, showInFooter, order, seoJson, isSmartTemplate)
Section(id, pageId, componentKey, variant, order, isHidden, contentJson, styleJson, advancedJson)
SiteVersion(id, websiteId, number, snapshotJson, createdBy, createdAt, note)      ← publish history
EditorChange(id, websiteId, userId, patchJson, createdAt)                          ← autosave / undo log
Product(id, websiteId, name, slug, descriptionHtml, price, salePrice, sku, stock,
        categoryId, isAvailable, isFeatured, images[], seoJson)
ProductVariant(id, productId, optionName, optionValue, sku, stock, priceDelta)
Collection(id, websiteId, name, slug, coverImage, mode[manual|automatic], rulesJson, showInShop, order)
CollectionProduct(collectionId, productId, order)
BlogPost(id, websiteId, title, slug, bodyJson, coverImage, category, status, publishAt, authorId, seoJson)
MediaAsset(id, workspaceId, folderId, url, type, sizeBytes, width, height, altText, usedIn[])
MediaFolder(id, workspaceId, name)
Enquiry(id, websiteId, sourcePage, name, email, phone, message, status[new|replied|archived])
EnquiryReply(id, enquiryId, userId, body, sentAt)
Order(...) + OrderItem(...)          ← basic cart & checkout for store templates
Domain(id, websiteId, hostname, isPrimary, source[purchased|connected], dnsStatus,
       sslStatus, verificationJson, expiresAt, autoRenew)
Plan(id, name, priceMonthly, priceYearly, limitsJson), Subscription, Invoice, Payment, Coupon
AiRequest(id, workspaceId, userId, feature, model, inputTokens, outputTokens, costUsd, status, createdAt)
AiSuggestion(id, websiteId, targetRef, beforeJson, suggestionJson, status[pending|applied|dismissed])
AnalyticsEvent(...)                  ← partitioned by day
Category(id, name, icon, description, keywords[], defaultPageTypes[], visible, order)
Template(id, key, name, categoryId, plan[free|premium], status[draft|review|live], currentVersionId)
TemplateVersion(id, templateId, version, schemaJson, changelog, publishedBy, createdAt)
PageType(id, key, name, kind[static|smart|legal], defaultSectionsJson)
SectionDefinition(id, key, name, group, componentKey, variants[], status)
ComponentDefinition(id, key, type[section|element], version, settingsSchemaJson, status)
SupportTicket, TicketMessage, AuditLog, PlatformSetting, FeatureFlag
```

### 5.3 Template schema and component registry (most important architecture rule)
Admins must be able to add **new templates and sections without changing frontend code**, as long as they use components that exist in the registry.

- `packages/blocks` exports a **registry**: `{ [componentKey]: { component, settingsSchema (Zod), defaultContent, variants, editorFields } }`.
- A **template** is JSON, validated with Zod in `packages/schema` and shown in `30-admin-templates.png`:
```json
{
  "id": "maison", "version": "2.4.0", "category": "jewellery",
  "theme": { "palette": "heritage-gold", "fonts": ["Playfair Display", "Plus Jakarta Sans"], "buttonShape": "square" },
  "pages": [
    { "type": "home", "sections": [
      { "component": "HeroSplit", "variant": "arch" },
      { "component": "FeatureStrip" },
      { "component": "ProductGrid", "source": "products.featured" } ] },
    { "type": "product", "dynamic": true, "sections": [ { "component": "ProductGallery" }, { "component": "ProductInfo" } ] }
  ]
}
```
- On import, validate that: every `component` exists in the registry; content matches each component's settings schema; required pages exist (Home, Contact, Privacy, Terms); images are optimised. Show the results like the checklist in image 30.
- The **editor's right panel is generated from `editorFields`**. Only fields declared there appear (see `34-admin-component-library.png`). Group them into Content / Style / Advanced. Advanced stays collapsed by default.
- Templates are versioned. Existing websites stay on their version until the owner chooses "Update design"; admins can roll back.

### 5.4 Smart (dynamic) pages
`Product Details` and `Blog Post` are **one template each**, rendered for every product/post (`/shop/[slug]`, `/blog/[slug]`). Sections bind to data with `source` paths (`product.name`, `product.price`, `products.featured`, `collection.products`). The Shop page and the Product Details page read from the **same product table**. Editing a product updates both automatically (shown in images 02, 05, 25).

---

## 6. Customer app: required behaviour

**Onboarding (images 11 → 12 → 13 → 03 → 14 → 15, then the editor)**
- 5-step stepper: Business info → Category → Template → Content → Publish. "Save & exit" works at every step, so the user can resume later.
- Only business name is required. Logo upload or "Make one with AI".
- Category: AI suggests the best match from the business description using category `keywords`.
- Template Gallery: category chips with counts, search, All/Free/Premium, "Best match" badge, hover with View Demo / Use This Template. Premium templates show an upgrade prompt on lower plans.
- Content setup: AI writes all 10 starter pages (Home, About Us, Shop/Collections, Product Details, Contact Us, Privacy Policy, Terms & Conditions, Gallery, FAQ, Blog) from the business info, streaming page by page with progress. Each block has Looks good / Edit myself / Regenerate / Shorter / More friendly. "Skip to editor" is always available.
- The website is created as a **draft** and reserves `name.lumora.site`.

**Dashboard (04)**: live/draft status, URL, last published, setup checklist with %, KPIs, visitors chart, quick actions, recent activity.

**My Websites (16)**: cards with status, URL, stats, Edit / Dashboard / View; create new; AI "finish your website" banner; plan limit shown.

**Products (05)**: table with filters (All / In stock / Low stock / Hidden), search, category filter, bulk select, import CSV. Edit drawer: photos (drag to reorder, first = cover), name, description (Write with AI), price, sale price, SKU, category, stock, variants (e.g. ring size), Available to buy, Featured (shows on Home). Delete needs confirmation.

**Collections (17)**: manual or automatic (rules such as "Category is Rings AND Tag has engagement"), cover, visibility, drag order.

**Media Library (06)**: folders, drag-and-drop upload with progress, grid/list, file details, "Used on N pages", image description (alt text) with AI suggestion, free stock photo search, download, delete (warn if the file is in use).

**Blog (18)**: list with tabs (All/Published/Drafts/Scheduled), stats, AI post ideas, "Write a post with AI", scheduling, categories, cover image, SEO per post.

**Enquiries (19)**: inbox from all website forms, statuses New/Replied/Archived, contact actions (call, WhatsApp, email), AI-suggested reply (Use / Regenerate / More formal), reply by email from the app, email notification to the owner.

**SEO (07)**: site score (0-100) with fix list and AI "Fix" buttons, per-page title/description with character counters, main search phrase, page address, "Let Google show this page", Google + social share previews, automatic sitemap.xml, robots.txt, structured data (Organization, Product, Article, FAQ).

**Domains (20) + Publishing (08)**: free subdomain; search & buy domains (registrar API); connect an existing domain with plain-language step-by-step instructions, copyable A/CNAME records, automatic verification polling, progress stepper, free SSL; primary domain + redirects; publish history with Restore.

**Analytics (21)**: visitors, page views, time on site, orders, conversion; chart; traffic sources; top pages; devices; cities; AI insight; date ranges; CSV/PDF export.

**Billing (22)**: current plan, usage meters (websites, storage, AI credits), plan cards monthly/yearly, change/cancel plan, payment method, invoices (PDF).

**Account Settings (23)**: profile, password & 2-step sign-in, team members with roles and invitations, notification preferences, language/region, export my data, delete account (with strong confirmation).

---

## 7. Visual editor: required behaviour (images 01, 02, 24-27)

- **Layout:** top toolbar (logo, website switcher, Desktop/Tablet/Mobile, Undo/Redo, zoom, AI Assistant, Save Draft, Preview, Publish Website) · left icon rail (Home, Pages, Sections, Design, Widgets, Products, Media, Settings, Help) · left content panel · centre canvas · right properties panel (Content / Style / Advanced) · bottom bar (autosave status, breadcrumb, View Live Site, Publish).
- **Canvas** renders the real site using the same `packages/blocks` components as the published renderer, inside an iframe for style isolation. Hover = dashed outline; click = selected (violet outline + label + floating toolbar: move up/down, duplicate, AI, delete). Text can be edited inline. Every change appears immediately.
- **Pages panel (02):** thumbnails, status (Published/Draft/Not in menu), groups (Main menu, Footer only, Smart templates), drag to reorder (updates the navigation), 3-dot menu: Edit, Rename, Duplicate, Hide from menu, SEO settings, Delete (confirmation, goes to trash for 30 days). Clicking a page switches the canvas without leaving the editor. Page settings: name, address, show on website, show in main menu, show in footer, Google preview.
- **Sections panel (01):** ordered list with drag handles, visibility eye, add section from the library (Hero Banner, About, Products, Testimonials, Gallery, FAQ, Contact Form, Newsletter, Features, Custom). Thumbnails in the picker.
- **Design panel (24):** theme colour palettes (+ custom), font pairs, button shape. These are global theme tokens applied site-wide.
- **Properties panel:** generated from the component's `editorFields`. Content (headings, text, images, buttons + link picker to pages/products/URL, product info), Style (background colour/image/video from theme, alignment, spacing S/M/L, heading size, corners, borders, button style), Advanced (visibility per device, anchor ID, section SEO, custom class), collapsed by default.
- **Data-bound fields (25):** show as blue "linked" chips with a link to the product editor instead of editable text.
- **Undo/redo:** at least 100 steps, keyboard shortcuts (Ctrl+Z / Ctrl+Shift+Z), survives page switches.
- **Autosave:** every change is saved as a draft patch within ~1.5 s. Show "Saving…" → "All changes saved · just now". Work offline briefly and retry. Detect if two editors open the same website and show a friendly lock or presence notice.
- **Device preview:** Desktop 1280+, Tablet 768, Mobile 390 with device frames; per-device visibility settings honoured.
- **Preview:** opens the draft in a new tab on a private preview URL.
- **Publish (27):** dialog with a pre-publish checklist (content, mobile, SSL, SEO warnings with "Fix with AI"), list of changed pages, Publish now → progress → success modal with live URL, Copy, Share, View Live Site. Every publish creates a `SiteVersion`.

---

## 8. AI assistant (available everywhere)

Capabilities: generate website content, About Us text, product descriptions, headings, FAQ questions, SEO titles/descriptions, image suggestions (stock search + alt text), review incomplete pages, translate content, reply to enquiries, blog post drafts, category matching, logo ideas.

Rules:
- Every AI result is stored as an `AiSuggestion` and shown as a **preview** (on the canvas with an "AI preview" tag, as in image 26, or in a suggestion card as in image 01) with **Apply / Regenerate / Dismiss**. Nothing is written to user content until Apply. Applying is one undo step.
- Use the business info, category, page context and existing content as context. Return structured JSON validated with Zod (no free-form parsing).
- Stream long outputs. Show credits remaining. Enforce per-plan monthly credits and per-minute rate limits.
- Log every call (`AiRequest`: feature, model, tokens, cost, latency, status) for the admin AI Usage screen (38).
- Content safety filter on inputs and outputs. Admin can set a monthly budget, alerts at 80%, and auto-pause free-plan AI at 100%.
- Keep prompts in versioned files in `packages/ai/prompts/`, one per feature, with eval examples.

---

## 9. Super admin: required behaviour (images 09, 28-42)

Separate route group `/admin`, only for platform roles, with a dark sidebar. Every admin action writes an `AuditLog`.

- **Dashboard (09):** users, live websites, MRR, AI cost vs budget, open tickets, sign-ups vs publishes chart, AI cost by feature, templates table, "needs attention" list.
- **Users (28):** search/filter/export, plan, websites, status (Active/Trial/Payment due/Suspended), impersonate (with audit log and banner), suspend, reset 2-step sign-in.
- **Websites (29):** search, status filters, moderation queue (flagged content), open, suspend, transfer ownership.
- **Templates (30):** list, create/import JSON, edit metadata (category, plan, pages), live schema view with validation results, preview on all devices, publish to gallery, version history with compare/rollback.
- **Categories (31):** CRUD, icon, description, AI keywords, default pages, visible toggle, drag order, "coming soon".
- **Page Templates (32):** page types (static / smart / legal) with default section lists.
- **Section Library (33):** section definitions with preview thumbnails, variants, group, status (Live/Beta).
- **Component Library (34):** registry viewer: component key, type, settings count, version, usage count, status (Stable/Beta/Deprecated), settings schema with preview. Components themselves are added in code (`packages/blocks`) and become available after deploy; sections and templates built from them need no code.
- **Media (35):** storage totals, by type, large/unoptimised/flagged files, storage rules.
- **Subscriptions (36):** plans, prices, subscriber counts, MRR, churn, editable plan limits (websites, products, storage, AI credits, domains, team members, premium templates), coupons.
- **Payments (37):** transactions across providers, statuses, refunds, retries, provider settings.
- **AI Usage & Cost (38):** requests, tokens, cost, cost per user, acceptance rate, daily cost chart vs budget, by-feature table, budget & safety toggles.
- **Publishing (39):** live build queue (Queued/Building/Live/Failed), logs, retry, pause publishing, CDN health. A failed build must never take down the customer's live site.
- **Domains (40):** all domains with DNS and SSL status, registrar, expiry, auto-retry info.
- **Support Tickets (41):** list with priority and category, conversation view, account context panel (plan, recent payments, errors), AI-suggested reply, internal notes, assign, resolve, quick actions (e.g. grant 7-day upgrade).
- **Platform Settings (42):** general, branding, AI providers and limits, email, payments, domains & hosting, security (admin 2-step sign-in, auto-moderation, Google sign-up), languages, maintenance mode.

---

## 10. Publishing pipeline (follow `10-workflow.png`)

1. User clicks Publish → API validates and freezes the current draft into a `SiteVersion` snapshot (pages, sections, theme, nav, SEO, referenced product/blog IDs).
2. Job queued (`publish-website`) → renderer pre-renders static pages, generates sitemap/robots/structured data and an OG image, and purges the CDN cache for that hostname.
3. Product, blog and collection changes do **not** need a full publish: they revalidate only the affected pages (ISR on-demand revalidation), so stock and prices stay current.
4. Status events stream to the editor (progress UI) and appear in the admin queue.
5. On failure: keep the previous version live, notify the user in plain language, log details for admin, and allow retry.
6. Restore = publish an older `SiteVersion`.

Custom domains: add hostname → show records → poll verification every few minutes (plus a "Check again" button) → issue SSL automatically → mark Connected → optional redirect www/apex → renew automatically and alert before expiry.

---

## 11. Non-functional requirements

- **Performance:** published sites score 90+ on Lighthouse mobile; LCP < 2.5 s; images responsive and lazy-loaded; editor interactions < 100 ms.
- **Security:** RLS + tenant scoping; CSRF protection; rate limiting; signed upload URLs; HTML sanitisation for rich text and custom code; secrets in env/secret manager; 2-step sign-in; audit logs; GDPR/DPDP data export & delete.
- **Accessibility:** WCAG 2.1 AA for the app and default templates (contrast, focus states, keyboard navigation, alt text prompts).
- **i18n:** app UI translatable; published sites support multiple languages (AI translation + manual edits) with `hreflang`.
- **UX states on every screen:** loading skeletons, empty states with a clear next action, success toasts, inline validation, confirmation dialogs for destructive actions, helpful descriptions under fields, tooltips for anything unfamiliar.
- **Reliability:** daily DB backups, point-in-time recovery, idempotent webhooks and jobs.

---

## 12. Build phases and acceptance criteria

Complete each phase fully and demo it before moving on.

| Phase | Scope | Done when |
|---|---|---|
| **1. Foundation** | Monorepo, design system tokens + components (section 4) in Storybook, auth, workspaces/roles, DB schema + seed (Ivy & Gold demo), app shells (customer + admin sidebars) | Storybook matches the components seen in the images; login works; empty dashboard shells match 04/09 layouts |
| **2. Blocks & templates** | Component registry, 15+ section components (Hero, Features, ProductGrid, About, Testimonials, Gallery, FAQ, ContactForm, Newsletter, Footer, Header, ProductGallery, ProductInfo, BlogList, BlogPost…), template JSON schema + validator, the **Maison** template with 10 pages, renderer app | Maison renders on a subdomain and looks like `14-template-preview.png` on desktop and mobile |
| **3. Onboarding** | Screens 11, 12, 13, 03, 14, 15 with AI content generation | A new user goes from sign-up to a draft site with 10 AI-written pages in under 5 minutes |
| **4. Visual editor** | Screens 01, 02, 24, 25: canvas, selection, inline edit, properties panel from schema, pages & sections management, design panel, device preview, undo/redo, autosave | Every editor interaction in section 7 works; refreshing never loses work |
| **5. Content management** | Products (05), Collections (17), Media (06), Blog (18), smart pages, enquiries (19) + contact form submissions | Editing a product updates Shop + Product Details pages; form submissions arrive in Enquiries and by email |
| **6. Publishing & domains** | Screens 27, 08, 20: publish pipeline, versions/restore, subdomains, custom domains, SSL | Publish → live in < 60 s; custom domain connects with SSL; restore works |
| **7. AI everywhere** | Assistant panel (26), inline suggestions, SEO fixes, alt text, translations, enquiry replies, page review, credits & cost tracking | No AI path can modify content without Apply; every call is logged with cost |
| **8. Grow** | SEO (07), Analytics (21), Dashboard (04), My Websites (16) | Real events populate analytics; SEO score updates as issues are fixed |
| **9. Billing** | Plans, Stripe + Razorpay, limits enforcement, Billing (22), Account Settings (23) | Upgrading/downgrading changes limits instantly; invoices downloadable; failed payments retried |
| **10. Super admin** | Screens 09, 28-42 | Admin can add a new template from JSON and a new section definition without a code deploy, and it appears in the gallery/editor |
| **11. Hardening** | Playwright E2E for the full workflow in `10-workflow.png`, visual regression vs images, accessibility, performance, security review, docs | All E2E paths pass; Lighthouse 90+; no critical security findings |

---

## 13. Deliverables

- Complete source code in the monorepo described above, with `README.md` (setup in under 10 minutes), `.env.example`, Docker Compose for local Postgres/Redis, and seed script.
- Database migrations and a demo seed (Ivy & Gold Jewellery with products, blog posts, enquiries; 6 templates; 10 categories; 4 plans; an admin user).
- `docs/ARCHITECTURE.md`, `docs/TEMPLATE_SCHEMA.md` (how admins write templates), `docs/COMPONENT_REGISTRY.md` (how developers add components), `docs/DECISIONS.md`.
- Test suites (unit + E2E) and CI pipeline (lint, typecheck, test, build, preview deploy).

**Start now with Phase 1.** First, list the folders and files you will create, then build them. At the end of each phase, give me a short summary, show screenshots next to the matching mockup images, and list anything that is not finished yet.
