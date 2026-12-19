import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import { getIndex } from '@/lib/scenarios';
import './globals.css';

export const metadata: Metadata = {
  title: 'Frontend Interview Practice Dashboard',
  description: 'Runnable frontend and full-stack interview scenarios, all local.',
};

// New scenario folders should show up without a rebuild.
export const dynamic = 'force-dynamic';

const themeScript = `try{var t=localStorage.getItem('fpd:theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const index = getIndex();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppShell index={index}>{children}</AppShell>
      </body>
    </html>
  );
}
