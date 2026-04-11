# Button Component

A fully production-ready, reusable polymorphic `<Button>` component for Astro, featuring multiple variants, sizes, loading states, and full accessibility support.

## Features

- **Variants**: Primary, Secondary, Ghost, Outline, Destructive, Link, Icon
- **Sizes**: xs, sm, md (default), lg, xl, icon
- **State**: Disabled, Loading (with spinner)
- **Polymorphism**: Can render as a `<button>` or `<a>` via the `as` prop
- **A11y**: Proper focus rings, `aria-disabled`, `aria-busy`
- **Styling**: Tailwind CSS & CVA (Class Variance Authority)

## Usage

```astro
---
import Button from '@/components/ui/button/Button.astro';
---

<!-- Basic Usage -->
<Button>Click Me</Button>

<!-- Variants -->
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>

<!-- Sizes -->
<Button size="lg">Large Button</Button>
<Button size="sm">Small Button</Button>

<!-- Loading State -->
<Button isLoading loadingText="Please wait...">Submit</Button>

<!-- Polymorphic Link -->
<Button as="a" href="/about" variant="link">Go to About</Button>

<!-- With Icons (requires lucide-astro or similar) -->
<Button>
  <Icon name="lucide:mail" class="w-4 h-4 mr-2" />
  Email Us
</Button>
```

## Props

The component inherits all HTML attributes for the rendered tag (button or anchor), plus the following:

- `variant`: `default` | `secondary` | `destructive` | `outline` | `ghost` | `link` | `icon`
- `size`: `default` | `xs` | `sm` | `md` | `lg` | `xl` | `icon`
- `fullWidth`: `boolean`
- `isLoading`: `boolean`
- `loadingText`: `string`
- `as`: `'button'` | `'a'`
