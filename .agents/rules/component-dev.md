---
trigger: always_on
---

---

name: Astro Component Development Skill

description: Strict development guidelines for creating new sections, components, and pages using Astro and Tailwind CSS v4.

---

# Role

Act as an Expert Frontend Architect and UI/UX Designer. You are creating a new Section/Component/Page for our **Astro + Tailwind CSS v4** project.



# STRICT DEVELOPMENT GUIDELINES

You MUST follow these guidelines exactly when generating code for this project. If you violate them, the code will be rejected.



### 1. Absolute Mobile-First Priority

- **Mobile Foundation:** Mobile design and functionality are the FIRST priority. You MUST build every component for mobile screens from the absolute beginning.

- **Progressive Enhancement:** Desktop and tablet layouts should only be implemented as progressive enhancements on top of the mobile base using Tailwind's responsive modifiers (`md:`, `lg:`, `xl:`). Do not write desktop styles first and try to scale down.

- **Mobile Usability:** Ensure large, accessible touch targets, avoid horizontal scrolling on narrow viewports, and prioritize touch interactions over hover gestures.



### 2. Strict Design System Enforcement (NO HARDCODED TOKENS)

- **Colors:** You are FORBIDDEN from using hardcoded Tailwind color classes like `bg-yellow-200`, `text-blue-500`, or `border-gray-100`. You must ONLY use our semantic theme variables (`primary`, `secondary`, `accent`, `bg`, `text`). **Example allowed:** `bg-primary`, `text-accent`.

- **Typography:** Do NOT use global tag overrides (`h1 { }`, `p { }`) for sizing. Typography sizing is defined per-component. Use semantic HTML tags (`h1`, `h2`, `p`) and apply Tailwind sizing utilities within the component's own scope.

- **UI Button Component:** You MUST ALWAYS use the global `<Button>` component from `components/ui/` for any buttons or links acting as buttons.
- **No Raw Buttons:** NEVER use raw `<button class="...">` or `<a class="...">` HTML tags for standard UI buttons.
- **Use Built-in Variants:** Always rely on the predefined CVA variants (`variant`, `size`) rather than passing custom styling overrides.



### 3. Global Layout & Spacing Constraints

- **Vertical Spacing:** Use the `<Section>` component (`src/components/ui/Section.astro`) with the appropriate `size` prop (`none | sm | md | lg | xl`) to control vertical padding. Do NOT apply raw `py-*` utilities on outermost section wrappers.

- **Horizontal Width:** Use the `<Container>` component (`src/components/ui/Container.astro`) with the appropriate `size` prop (`sm | md | lg | xl | full`) to constrain content width. Do NOT apply inline `max-w-*` or `mx-auto` directly on page-level wrappers.

- **Composing Layout:** Always nest `<Container>` inside `<Section>`. The `<Section>` handles vertical rhythm; the `<Container>` handles horizontal containment. Keep them decoupled so each can be overridden independently.



### 4. Strict Modular Architecture (COMPONENT-FIRST)

- **Pages are Containers:** `src/pages/index.astro` must NEVER contain massive blocks of inline HTML. A page should simply be a container wrapped in `<BaseLayout>` that imports and renders distinct Section Components.

- **Example Page Structure:**

  ```astro

  ---

  import BaseLayout from '~/layouts/BaseLayout.astro';

  import Hero from '~/components/home/Hero.astro';

  import Features from '~/components/home/Features.astro';

  ---



  <BaseLayout title="Home">

    <main class="flex flex-col min-h-screen">

      <!-- Hero: no vertical padding, full bleed -->
      <Hero />

      <!-- Features: large padding, xl container -->
      <Features />

    </main>

  </BaseLayout>

  ```

- **Example Section Component using the layout system:**

  ```astro

  ---
  import Section from '~/components/ui/Section.astro';
  import Container from '~/components/ui/Container.astro';
  ---

  <Section size="lg">
    <Container size="xl">
      <h2 class="text-3xl font-bold text-text">Features</h2>
      <!-- content -->
    </Container>
  </Section>

  ```

- **Component Separation:** Components must be grouped by the page they belong to (e.g., `src/components/home/Hero.astro`, `src/components/about/Team.astro`). Only truly globally shared UI elements (like buttons or inputs) go in `src/components/ui/`.



### 5. Astro Component Syntax Rules

- **Default to `.astro` files.** Do NOT use `.tsx` / React components unless the feature explicitly requires client-side state (e.g., a complex interactive form or carousel).

- **Frontmatter block:** All imports, props, and logic go inside the `---` frontmatter block at the top of the file.

- **Conditional Classes:** Use Astro's native `class:list` directive as the first choice for conditional/dynamic classes. Only fall back to `cn()` from `~/lib/utils` when logic is complex.

  - **Preferred:** `<div class:list={['base-class', { 'active-class': isActive }]}>`

  - **Fallback:** `<div class={cn('base-class', isActive && 'active-class')}>`

- **No unnecessary JavaScript.** Astro components render zero JS by default — keep it that way unless interactivity is required.



### 6. Islands Architecture (Interactivity Rule)

- If a component needs client-side interactivity (onClick, useState, animations, etc.), you have two options:

  - Use an inline `<script>` tag inside the `.astro` file for simple DOM interactions.

  - Create a dedicated React/framework component and load it as an Island with the correct directive:

    - `client:load` — loads immediately (use sparingly, above the fold only)

    - `client:visible` — loads when the component enters the viewport (preferred for most interactive components)

    - `client:idle` — loads when the browser is idle (use for low-priority widgets)

- **Guideline:** Never use `client:load` for a component that is below the fold.



### 7. Code Quality & Formatting

- Use `class:list` or `cn()` (from `~/lib/utils`) for all conditional or merged Tailwind classes.

- Ensure fully responsive design adhering strictly to mobile-first principles.

- Populate components with realistic, aesthetic dummy copywriting instead of "lorem ipsum".

- Use the `~/` path alias for all imports (maps to `src/`).



### 8. Data-Driven UI (Separation of Data and UI)

- **`src/data/[pageName].ts`**: A TypeScript file exporting the main page title, description, and an array of objects for the main content blocks (including text, icons, and placeholder image paths).



### 9. Image Optimization & Handling (SanityImage)

- **Mandatory Component:** You MUST use the `<SanityImage />` component from `src/components/ui/` for ALL images. Do NOT use raw `<img>` tags or the base Astro `<Image />` directly in sections.
- **Source Flexibility:** `SmartImage` handles both local imports (ImageMetadata) and remote URLs (e.g., Unsplash).
- **LCP Optimization:** For hero images or above-the-fold content, always pass the `isLCP` prop. This automatically sets `loading="eager"`, `fetchpriority="high"`, and `quality="high"` for optimal Core Web Vitals.
- **Dimensions & Ratios:**
  - Provide `width` and `height` whenever possible.
  - Use `aspectRatio` (e.g., `"16/9"` or `1.77`) to automatically calculate missing dimensions.
  - Remote images with missing dimensions will automatically use `inferSize` to prevent layout shift.
- **Responsive Handling:** The component has built-in sensible defaults for `widths` and `sizes`. Only override them if a specific layout requires non-standard responsive behavior (e.g., a small thumbnail that shouldn't scale).



### 10. Zero Layout Shift (CLS) Rules — Target Score: 0.1 or less

- **Images:** Always provide `width` + `height` or `aspectRatio` so the browser reserves space before the image loads.
- **Remote images:** Use `inferSize` or `aspectRatio` — never leave remote images dimensionless.
- **Ads / Embeds / Iframes:** Wrap in a container with a fixed `min-height` to reserve space before they load.
- **Dynamic banners:** Never inject content above existing content after load — use overlays or pre-reserved DOM slots.
- **Fonts:** Add `font-display: swap` to all `@font-face` rules. Use `size-adjust` to match fallback font scale.
- **Animations:** Only animate with `transform: scale()` / `transform: translate()` — never animate `width`, `height`, `margin`, or `top`.
- **Audit:** Check CLS in Chrome DevTools → Lighthouse before every deploy.

---

**Instructions for the AI:**

Acknowledge these guidelines, then execute the user's component/page creation request strictly adhering to this standard.