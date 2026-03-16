# ZenNotes — Minimalist Memo App

A high-fidelity, Apple-inspired memo app built with Next.js, Tailwind CSS, and Framer Motion. Notes are stored locally in the browser.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Notes** — Create, edit, pin, duplicate, and delete notes with optional title, content, color, tags, and folder.
- **Folders** — Organize notes with custom categories (emoji + color).
- **Views** — Masonry grid or list view; sort by last modified, created, title, or color.
- **Search** — Filter by title, content, or tags.
- **Local storage** — All data stays in your browser; no account required.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Radix UI (dialogs, dropdowns, tooltips)
- Lucide React icons

## Project structure

```
src/
├── app/           — Layout, globals, page
├── components/    — Layout (Sidebar, Header), notes (NoteCard, NoteGrid, NoteEditor, EmptyState), ui (shadcn-style)
├── hooks/        — useNotes, useCategories
├── lib/           — utils, dateUtils
└── types/         — Note, Category, etc.
```
