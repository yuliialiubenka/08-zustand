import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/metadata';

const roboto = Roboto({
    weight: ['400', '500', '700'],
    variable: '--font-roboto',
    display: 'swap',
    subsets: ['latin'],
});

const title = 'NoteHub — your personal notes';
const description =
    'NoteHub is a simple app for creating, searching and organizing personal notes by tags.';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    openGraph: {
        title,
        description,
        url: SITE_URL,
        siteName: SITE_NAME,
        images: [OG_IMAGE],
        type: 'website',
    },
};

export default function RootLayout({ children, modal }: LayoutProps<'/'>) {
    return (
        <html lang="en" className={roboto.variable}>
            <body>
                <TanStackProvider>
                    <Header />
                    {children}
                    {modal}
                    <Footer />
                    <Toaster position="top-right" />
                </TanStackProvider>
            </body>
        </html>
    );
}
