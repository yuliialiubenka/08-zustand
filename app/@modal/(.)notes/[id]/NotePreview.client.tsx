'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import css from './NotePreview.module.css';
import Modal from '@/components/Modal/Modal';
import Loader from '@/components/Loader/Loader';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import { fetchNoteById } from '@/lib/api';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
});

export default function NotePreviewClient() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const {
        data: note,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['note', id],
        queryFn: () => fetchNoteById(id),
    });

    const closeModal = () => router.back();

    return (
        <Modal onClose={closeModal}>
            {isLoading && <Loader />}
            {!isLoading && (error || !note) && <ErrorMessage>Something went wrong.</ErrorMessage>}
            {note && (
                <div className={css.item}>
                    <button className={css.backBtn} onClick={closeModal}>
                        Back
                    </button>
                    <div className={css.header}>
                        <h2>{note.title}</h2>
                    </div>
                    <p className={css.tag}>{note.tag}</p>
                    <p className={css.content}>{note.content}</p>
                    <p className={css.date}>
                        Created: {dateFormatter.format(new Date(note.createdAt))} UTC
                    </p>
                </div>
            )}
        </Modal>
    );
}
