'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import css from './NoteForm.module.css';
import { createNote, type CreateNoteParams } from '@/lib/api';
import { useNoteStore } from '@/lib/store/noteStore';
import { NOTE_TAGS, type NoteTag } from '@/types/note';

type FormErrors = Partial<Record<keyof CreateNoteParams, string>>;

const validationSchema = Yup.object({
    title: Yup.string()
        .min(3, 'Title must be at least 3 characters')
        .max(50, 'Title must be at most 50 characters')
        .required('Title is required'),
    content: Yup.string().max(500, 'Content must be at most 500 characters'),
    tag: Yup.string().oneOf(NOTE_TAGS, 'Choose a valid tag').required('Tag is required'),
});

export default function NoteForm() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const draft = useNoteStore(state => state.draft);
    const setDraft = useNoteStore(state => state.setDraft);
    const clearDraft = useNoteStore(state => state.clearDraft);
    const [errors, setErrors] = useState<FormErrors>({});

    useEffect(() => {
        useNoteStore.persist.rehydrate();
    }, []);

    const { mutate, isPending } = useMutation({
        mutationFn: createNote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notes'] });
            clearDraft();
            router.back();
        },
        onError: () => {
            toast.error('Failed to create the note. Please try again.');
        },
    });

    const formAction = (formData: FormData) => {
        const values: CreateNoteParams = {
            title: String(formData.get('title') ?? '').trim(),
            content: String(formData.get('content') ?? ''),
            tag: formData.get('tag') as NoteTag,
        };

        try {
            validationSchema.validateSync(values, { abortEarly: false });
        } catch (error) {
            if (error instanceof Yup.ValidationError) {
                setErrors(
                    Object.fromEntries(error.inner.map(({ path, message }) => [path, message])),
                );
            }
            return;
        }

        setErrors({});
        mutate(values);
    };

    const handleCancel = () => router.back();

    return (
        <form className={css.form} action={formAction}>
            <div className={css.formGroup}>
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    className={css.input}
                    value={draft.title}
                    onChange={event => setDraft({ title: event.target.value })}
                />
                {errors.title && <span className={css.error}>{errors.title}</span>}
            </div>

            <div className={css.formGroup}>
                <label htmlFor="content">Content</label>
                <textarea
                    id="content"
                    name="content"
                    rows={8}
                    className={css.textarea}
                    value={draft.content}
                    onChange={event => setDraft({ content: event.target.value })}
                />
                {errors.content && <span className={css.error}>{errors.content}</span>}
            </div>

            <div className={css.formGroup}>
                <label htmlFor="tag">Tag</label>
                <select
                    id="tag"
                    name="tag"
                    className={css.select}
                    value={draft.tag}
                    onChange={event => setDraft({ tag: event.target.value as NoteTag })}
                >
                    {NOTE_TAGS.map(tag => (
                        <option key={tag} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>
                {errors.tag && <span className={css.error}>{errors.tag}</span>}
            </div>

            <div className={css.actions}>
                <button
                    type="button"
                    className={css.cancelButton}
                    onClick={handleCancel}
                    disabled={isPending}
                >
                    Cancel
                </button>
                <button type="submit" className={css.submitButton} disabled={isPending}>
                    Create note
                </button>
            </div>
        </form>
    );
}
