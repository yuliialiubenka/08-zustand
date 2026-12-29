'use client';

import { useState } from 'react';
import Link from 'next/link';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import css from './NotesPage.module.css';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Loader from '@/components/Loader/Loader';
import EmptyMessage from '@/components/EmptyMessage/EmptyMessage';
import { fetchNotes } from '@/lib/api';
import type { NoteTag } from '@/types/note';

interface NotesClientProps {
    perPage: number;
    tag?: NoteTag;
}

export default function NotesClient({ perPage, tag }: NotesClientProps) {
    const [page, setPage] = useState(1);
    const [inputValue, setInputValue] = useState('');
    const [search, setSearch] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['notes', page, search, tag],
        queryFn: () => fetchNotes({ page, perPage, search, tag }),
        placeholderData: keepPreviousData,
        throwOnError: true,
    });

    const notes = data?.notes ?? [];
    const totalPages = data?.totalPages ?? 0;

    if (totalPages > 0 && page > totalPages) {
        setPage(totalPages);
    }

    const updateSearch = useDebouncedCallback((value: string) => {
        setSearch(value.trim());
        setPage(1);
    }, 500);

    const handleSearchChange = (value: string) => {
        setInputValue(value);
        updateSearch(value);
    };

    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                <SearchBox value={inputValue} onChange={handleSearchChange} />
                {totalPages > 1 && (
                    <Pagination pageCount={totalPages} currentPage={page} onPageChange={setPage} />
                )}
                <Link href="/notes/action/create" className={css.button}>
                    Create note +
                </Link>
            </header>
            {isLoading && <Loader />}
            {data && notes.length === 0 && <EmptyMessage />}
            {notes.length > 0 && <NoteList notes={notes} />}
        </div>
    );
}
