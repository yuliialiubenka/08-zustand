'use client';

import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import Loader from '@/components/Loader/Loader';

export default function NotePreviewLoading() {
    const router = useRouter();

    return (
        <Modal onClose={() => router.back()}>
            <Loader />
        </Modal>
    );
}
