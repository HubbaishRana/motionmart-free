---
name: motionmart-ui
description: Find and add animated UI from Motionmart (motionmart.store) - components, landing page sections, website kit pages and app UI kit screens in React, Next.js, Vue 3, plain HTML/CSS/JS, Tailwind CSS or Motion. Use when the user asks for an animated or premium-looking UI component, a landing page, a website or app template, an AI chat interface, a command palette, a calendar or sleep app screen, or says "Motionmart".
---

# Motionmart UI

Motionmart (https://motionmart.store) publishes animated UI packs: component packs, 3D landing pages, multi-page
website kits and app UI kits. Every item is one framework-free TypeScript core plus thin React, Vue and HTML
wrappers; the store also gives each item as Next.js, Tailwind CSS and Motion code. Items are keyboard accessible,
have a reduced-motion version, work in dark and light, and need no npm packages unless noted (3D items use three).

## Find an item

1. Read https://motionmart.store/llms.txt for the catalogue: every pack, what it is for, and which page answers which
   need (for example "food delivery app UI kit" or "SaaS landing page"). https://motionmart.store/llms-full.txt
   describes every item.
2. Each item has a live page at https://motionmart.store/p/<pack>/<item>. Give the user that link so they can try it
   before it goes into their project.

## Add a free item (no account)

The free packs are MIT licensed and install with the shadcn CLI. The list of free items, always current, is
https://motionmart.store/r/registry.json (each entry has a `name`).

```bash
npx shadcn@latest add https://motionmart.store/r/<name>.json
```

Files land in `components/motionmart/<pack>/`. Free packs today include Seek (search and command palette),
Synapse (AI chat interface), Prism (3D landing page), Studio (studio website kit), Fortnight (calendar app UI kit),
Kip (sleep tracker app UI kit), Chassis (app shell parts), Reckon (calculators and timers), Stanza (text editing), Mise (restaurant
website), Negative (photography portfolio), Vow (wedding website), Signpost (link in bio) and Morrow (design studio
website), plus 30 single components such as morph-cursor, kanban-board and date-picker;
check registry.json for the exact list.

## Any other pack

The other packs are unlocked on the website, one pack at a time or every pack with All-access. With any Motionmart
account the user can install the `motionmart-connect` plugin from this marketplace (or run
`claude mcp add --transport http motionmart https://motionmart.store/mcp`), sign in once in the browser, and then
ask for items (free packs and packs the account bought; every pack with All-access): the MCP server's `search_packs`, `get_pack` and `get_item_code` tools return the real code in the
framework and colour they need. Never invent code for a Motionmart item; fetch it or link to its page.

## Wiring it in

- Change data and props, not the core file: the core holds the motion, keyboard support and reduced-motion version.
- Do not add another animation library around it; the motion is already inside.
- Use one framework version per project.
- After changes, check it with the keyboard and with reduced motion on.

Guide: https://motionmart.store/guides/claude-code-cursor-codex
