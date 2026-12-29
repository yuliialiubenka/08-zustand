import type { Metadata } from 'next';
import { connection } from 'next/server';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/metadata';
import NoteDetailsClient from './NoteDetails.client';
import css from './NoteDetails.module.css';

const DESCRIPTION_LENGTH = 150;

export async function generateMetadata({ params }: PageProps<'/notes/[id]'>): Promise<Metadata> {
    const { id } = await params;
    const url = `${SITE_URL}/notes/${id}`;

    try {
        const note = await fetchNoteById(id);
        const title = `${note.title} | NoteHub`;
        const description = note.content
            ? note.content.slice(0, DESCRIPTION_LENGTH)
            : `Note with the ${note.tag} tag in NoteHub.`;

        return {
            title,
            description,
            openGraph: {
                title,
                description,
                url,
                siteName: SITE_NAME,
                images: [OG_IMAGE],
                type: 'article',
            },
        };
    } catch {
        const title = 'Note not found | NoteHub';
        const description = 'This note does not exist or could not be loaded.';

        return {
            title,
            description,
            openGraph: { title, description, url, siteName: SITE_NAME, images: [OG_IMAGE] },
        };
    }
}

export default async function NoteDetails({ params }: PageProps<'/notes/[id]'>) {
    await connection();

    const { id } = await params;
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ['note', id],
        queryFn: () => fetchNoteById(id),
    });

    return (
        <main className={css.main}>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <NoteDetailsClient />
            </HydrationBoundary>
        </main>
    );
}
