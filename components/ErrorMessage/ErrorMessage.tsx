import type { ReactNode } from 'react';
import css from './ErrorMessage.module.css';

interface ErrorMessageProps {
    children: ReactNode;
}

export default function ErrorMessage({ children }: ErrorMessageProps) {
    return <p className={css.text}>{children}</p>;
}
