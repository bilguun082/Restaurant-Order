import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/features/navigation/Navbar';

export const metadata: Metadata = {
  title: 'TavolaPOS - Restaurant Ordering System',
  description:
    'Next.js, Tailwind, Express, GraphQL, Prisma & MongoDB Restaurant Ordering System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
