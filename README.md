# Graduation Guestbook

A digital graduation guestbook styled like a real leather-bound book. Friends and family open the cover, turn the pages by dragging them, and leave a short message that shows up in the book right away.

Designed and built by **Malak Almasri** for Farah Almasri's graduation.

<!-- Add a screenshot or GIF here: ![Graduation Guestbook](docs/screenshot.png) -->
<!-- Add the live link after deploying: **Live demo:** https://your-site.vercel.app -->

## Features

- **Opening animation.** A preloader shows the book cover with a progress bar, then the cover swings open and the camera zooms into the book.
- **Drag to turn pages.** Grab the edge of a page and drag it; the page follows your finger or mouse and snaps forward or back based on distance and flick speed. Clicking the page edge or using the arrow keys works too.
- **Two layouts.** A two-page spread with double-sided sheets on larger screens, and a single-page book with the same drag gesture on phones.
- **A book that feels physical.** Leather cover, gold trim, a spine, a ribbon bookmark, and page edges that get thicker or thinner as you move through the book.
- **Real messages.** Messages are stored in Supabase and appear in the book immediately after sending, three per page.
- **Arabic and English.** Messages and the form use `dir="auto"`, so Arabic is displayed right-to-left, with Arabic fallback fonts for the handwritten and serif styles.
- **Stickers.** Visitors can add a small sticker to their note.
- **Accessible by default.** Keyboard navigation, `inert` and `aria-hidden` on off-screen pages, visible focus states, and `prefers-reduced-motion` support.
- **Basic spam protection.** A hidden honeypot field, length limits enforced in the database, and row level security.

## Tech stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Postgres with row level security)
- Deployed on [Vercel](https://vercel.com)

No animation library: the page turns use CSS 3D transforms and pointer events.

## Getting started

### 1. Install

```bash
git clone https://github.com/malakalmasri76/graduation-guestbook.git
cd graduation-guestbook
npm install
```

### 2. Set up Supabase

Create a project at [supabase.com](https://supabase.com), open the **SQL Editor**, and run:

```sql
create table messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  message text not null check (char_length(message) between 1 and 600),
  mark text not null default '' check (char_length(mark) <= 4),
  photo_url text,
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table messages enable row level security;

-- Anyone can add a message
create policy "anyone can insert" on messages
  for insert to anon with check (approved = true);

-- Visitors only see messages that are approved
create policy "read approved" on messages
  for select to anon using (approved = true);
```

Visitors can only insert and read. They cannot edit or delete anything.

### 3. Environment variables

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Use the **Project URL** and the **anon / publishable** key from *Project Settings → API*. Never put the `service_role` key in the frontend. `.env` is already in `.gitignore`.

### 4. Add your photos

The "Graduation Memories" section reads three images from `public/`:

```
public/graduation-1.webp
public/graduation-2.webp
public/graduation-3.webp
```

Replace them with your own photos using the same names, or edit `src/components/Memories.tsx`.

### 5. Run

```bash
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── components/
│   ├── ui/              Icon, Botanical, Flourish, Photo, WritePen
│   ├── Preloader.tsx    Cover, progress bar and opening animation
│   ├── Hero.tsx         Landing section (the cover links to the book)
│   ├── Cover.tsx        The leather book cover
│   ├── Guestbook.tsx    Picks the desktop or mobile book
│   ├── DesktopBook.tsx  Two-page spread with double-sided sheets
│   ├── MobileBook.tsx   Single-page book with drag-to-turn
│   ├── BookIntro.tsx    Title page content
│   ├── Note.tsx         A single message
│   ├── MessageForm.tsx  Write-a-message form
│   ├── Memories.tsx     Photo scrapbook
│   └── Footer.tsx
├── lib/
│   ├── supabase.ts      Supabase client
│   ├── messages.ts      Fetch and submit messages
│   └── classes.ts       Shared Tailwind class strings
├── types.ts
├── index.css            Theme tokens (colors, fonts) and base styles
└── main.tsx
```

## How the page turning works

Each sheet of paper has a front and a back. The front is the right-hand page; once the sheet is flipped, its back becomes the left-hand page. A sheet is rotated around the spine with `rotateY`, and while you drag, the rotation angle is tied directly to the pointer position. On release, the sheet either completes the turn or returns, depending on how far it moved and how fast. The sheet being moved is raised above the others until its animation ends, so it never slips behind the pages that are already turned.

The mobile book uses the same idea with one page per leaf.

## Moderation

Messages show up immediately. If a message needs to be hidden, open **Table Editor → messages** in Supabase and untick `approved` for that row. It disappears from the book on the next load.

## Deployment

1. Push the repo to GitHub.
2. Import it into Vercel. It detects Vite automatically (build command `npm run build`, output directory `dist`).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under *Settings → Environment Variables*.
4. Deploy. If you add or change variables later, redeploy, since Vite embeds them at build time.

Free Supabase projects can pause after a period of inactivity, so check the site a few days before an event.

## Credits

Designed and built by [Malak Almasri](https://github.com/malakalmasri76).