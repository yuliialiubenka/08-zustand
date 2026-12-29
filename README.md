# NoteHub

Homework #7 of the React course: the final version of the NoteHub app built with Next.js (App
Router), with SEO metadata, the Roboto font and a note draft saved with Zustand. It works with a
personal collection of notes on the [NoteHub backend](https://notehub-public.goit.study/api/docs).

- `/` — home page with general information about NoteHub
- `/notes/filter/all` — all notes with search, pagination and deleting notes
- `/notes/filter/{tag}` — notes with one tag, for example `/notes/filter/Work`
- `/notes/[id]` — details of a single note; opened from the list, it shows in a modal window over
  the list
- `/notes/action/create` — a page for creating a note; the draft is kept while you type
- `/notes` — redirects to `/notes/filter/all`
- any other route or an unknown tag — the Not found page

The tags menu and the notes list are parallel routes: choosing a tag changes the URL and only the
notes area. Opening a note from the list is an intercepted route, and closing the modal returns to
the list it was opened from. The notes list and note pages prefetch data on the server with TanStack
Query and hydrate the cache on the client.

Every page has its own title, description and Open Graph data. The note form saves each change to a
Zustand store persisted in `localStorage`, so the draft survives Cancel and page reloads. It is
cleared only after the note is created.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, TanStack Query, Zustand, axios, Yup, use-debounce,
React Paginate, React Hot Toast, CSS Modules, modern-normalize, ESLint, Prettier. Deployed to
Vercel.

## Getting started

Requires Node.js 24 (LTS).

1. Install dependencies: `npm install`.
2. Get a personal token in the [backend docs](https://notehub-public.goit.study/api/docs)
   (`POST /auth` with your email).
3. Copy `.env.example` to `.env.local` and put the token there:

    ```
    NEXT_PUBLIC_NOTEHUB_TOKEN=your_notehub_token
    ```

    `.env.local` is in `.gitignore` and must never be committed.

4. Start the dev server: `npm run dev` and open [http://localhost:3000](http://localhost:3000).

On Vercel, add `NEXT_PUBLIC_NOTEHUB_TOKEN` in **Project Settings → Environment Variables** before
the first deploy. The variable is embedded at build time, so after changing it, redeploy.

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the dev server                    |
| `npm run build`        | Build the production version            |
| `npm start`            | Serve the production build locally      |
| `npm run typecheck`    | Check types                             |
| `npm run lint`         | Check code with ESLint                  |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

## Project structure

```
app/
    layout.tsx                      Header, Footer, providers, Roboto font and site metadata
    page.tsx                        home page
    not-found.tsx                   Not found page and its metadata
    loading.tsx                     loading message
    globals.css
    @modal/
        default.tsx                 empty modal slot
        (.)notes/[id]/
            page.tsx                intercepted note route: prefetch and cache hydration
            NotePreview.client.tsx  note query by id in the Modal, closing goes back
            loading.tsx             Modal with the loading message
    notes/
        filter/
            layout.tsx              sidebar and notes area
            @sidebar/
                default.tsx         SidebarNotes: tags menu
            [...slug]/
                page.tsx            notes by tag: metadata, prefetch and cache hydration
                Notes.client.tsx    notes query, pagination, debounced search
                loading.tsx
                error.tsx           error message for the notes list
        action/create/
            page.tsx                CreateNote page with NoteForm and its metadata
        [id]/
            page.tsx                note page: metadata, prefetch and cache hydration
            NoteDetails.client.tsx  note query by id, loading and error states
            loading.tsx
            error.tsx               error message for note details
components/
    TanStackProvider/               QueryClient and QueryClientProvider, no retries for 4xx errors
    Header/                         navigation to Home and Notes
    Footer/                         developer contacts
    SearchBox/                      controlled search input
    Pagination/                     React Paginate
    ArrowIcon/                      pagination arrows
    NoteList/                       notes list, link to details, delete mutation
    Modal/                          portal modal for any children
    NoteForm/                       form with formAction, draft from Zustand, Yup validation
    Loader/                         loading message
    EmptyMessage/                   message when there are no notes
    ErrorMessage/                   error message
lib/
    api.ts                          axios instance, fetchNotes, fetchNoteById, createNote, deleteNote and their types
    metadata.ts                     site URL and Open Graph image
    store/
        noteStore.ts                note draft: draft, setDraft, clearDraft, persisted in localStorage
types/
    note.ts                         Note, NoteTag, NOTE_TAGS
```

Each component folder has a `.tsx` file and a `.module.css` file with the same name, except
`TanStackProvider`, which renders no markup.
