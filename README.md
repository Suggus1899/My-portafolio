# Gustavo Colina — Portfolio

Personal portfolio and services site for Gustavo Colina (Suggus1899), Systems Engineer and Full-Stack Developer. Built with Next.js 16 (App Router) and TypeScript.

Live at [my-portafolio-puce.vercel.app](https://my-portafolio-puce.vercel.app/es).

## Stack

- **Framework:** Next.js 16 (App Router, React Compiler enabled)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **i18n:** next-intl — `en`, `es`, `fr`, `it` (`es` default)
- **Theming:** next-themes (light/dark)
- **Animations:** Framer Motion
- **Contact form:** EmailJS (no backend)
- **Package manager:** pnpm

## Getting started

Use pnpm 11.3.0 (pinned in `package.json`) with Node.js 22.13 or newer. Vercel uses Node.js 24.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm test` | Integrity checks (i18n parity, skills/icons, public assets) |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |

## Structure

- `src/app/[locale]/` — all pages, locale segment mandatory (`routing.ts`)
- `src/components/` — flat, one file per page section
- `src/data/` — static content (skills, experience, blog posts)
- `messages/{en,es,fr,it}.json` — i18n copy, keys must stay in sync across all four
- `src/config/constants.ts` — `SITE_URL`, `EMAIL`, `WHATSAPP_NUMBER`

## Deployment

Deployed on Vercel. Copy `.env.example` to `.env.local` for local contact form testing; `NEXT_PUBLIC_SITE_URL` controls canonical URLs and OG metadata, and `NEXT_PUBLIC_EMAILJS_*` variables enable the EmailJS contact form.

`vercel.json` uses Corepack to run the pinned pnpm version for installation and builds. Keep `pnpm-lock.yaml` committed; do not generate `package-lock.json` or use npm to install project dependencies.

Run `pnpm audit`, `pnpm lint` and `pnpm build` before deploying dependency updates.
