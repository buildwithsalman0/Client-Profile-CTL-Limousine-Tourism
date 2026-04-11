---
trigger: manual
---

# Astro Environment Variables — Recommended Setup Workflow

## 1. Create your `.env` file

In the project root, add your variables:

```env
# Server-only (never exposed to client)
DB_PASSWORD="foobar"
API_SECRET="my-secret-token"

# Public (available everywhere)
PUBLIC_API_URL="https://api.example.com"
```

---

## 2. Define a type-safe schema in `astro.config.mjs`

```js
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  env: {
    schema: {
      PUBLIC_API_URL: envField.string({ context: "client", access: "public" }),
      PORT:           envField.number({ context: "server", access: "public", default: 4321 }),
      API_SECRET:     envField.string({ context: "server", access: "secret" }),
      DB_PASSWORD:    envField.string({ context: "server", access: "secret" }),
    }
  }
});
```

---

## 3. Add TypeScript support in `src/env.d.ts`

```ts
interface ImportMetaEnv {
  readonly PUBLIC_API_URL: string;
  readonly DB_PASSWORD: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

---

## 4. Run `astro sync` to generate types

```bash
pnpm astro sync
```

---

## 5. Use variables in your components/routes

```ts
// Client-safe variables
import { PUBLIC_API_URL } from "astro:env/client";

// Server-only variables
import { API_SECRET, DB_PASSWORD } from "astro:env/server";
```

---

## Variable Access Rules

| Type                  | Context  | Access  | Available In        |
|-----------------------|----------|---------|---------------------|
| `PUBLIC_API_URL`      | client   | public  | Client + Server     |
| `PORT`                | server   | public  | Server only         |
| `API_SECRET`          | server   | secret  | Server only         |

> ⚠️ Never use `context: "client"` with `access: "secret"` — not supported.
