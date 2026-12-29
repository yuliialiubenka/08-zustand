import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import { NOTE_TAGS, type NoteTag } from '@/types/note';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/metadata';
import NotesClient from './Notes.client';

const PER_PAGE = 12;

const isNoteTag = (value: string): value is NoteTag =>
    (NOTE_TAGS as readonly string[]).includes(value);

export async function generateMetadata({
    params,
}: PageProps<'/notes/filter/[...slug]'>): Promise<Metadata> {
    const { slug } = await params;
    const [filter] = slug;

    if (slug.length > 1 || (filter !== 'all' && !isNoteTag(filter))) {
        notFound();
    }

    const isAll = filter === 'all';

    const title = `${isAll ? 'All notes' : `${filter} notes`} | NoteHub`;
    const description = isAll
        ? 'Browse all notes in NoteHub.'
        : `Browse notes with the ${filter} tag in NoteHub.`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: `${SITE_URL}/notes/filter/${filter}`,
            siteName: SITE_NAME,
            images: [OG_IMAGE],
        },
    };
}

export default async function NotesByTag({ params }: PageProps<'/notes/filter/[...slug]'>) {
    await connection();

    const { slug } = await params;
    const [filter] = slug;

    if (slug.length > 1 || (filter !== 'all' && !isNoteTag(filter))) {
        notFound();
    }

    const tag = filter === 'all' ? undefined : filter;
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ['notes', 1, '', tag],
        queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: '', tag }),
    });

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NotesClient perPage={PER_PAGE} tag={tag} />
        </HydrationBoundary>
    );
}
