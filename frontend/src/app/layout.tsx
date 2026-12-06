import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/features/navigation/Navbar";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "TavolaPOS - Restaurant Ordering System",
  description: "Next.js, Tailwind, Express, GraphQL, Prisma & MongoDB Restaurant Ordering System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="warm-bistro" suppressHydrationWarning>
      <body className="min-h-screen bg-app text-ink flex flex-col font-sans selection:bg-brand-100 selection:text-brand-700">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
