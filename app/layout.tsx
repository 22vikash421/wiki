import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers';
import { SiteHeader } from '@/components/site-header';
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://wiki.example.com'), title: { default: 'LuminaWiki', template: '%s · LuminaWiki' }, description: 'A premium Firebase-powered knowledge platform for articles, blogs, and communities.', openGraph: { title: 'LuminaWiki', description: 'Wikipedia meets Medium, Notion, and Dev.to.', type: 'website' }, twitter: { card: 'summary_large_image' } };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} font-sans`}><AppProviders><div className="fixed inset-x-0 top-0 z-50 h-1 bg-primary reading-bar"/><SiteHeader />{children}</AppProviders></body></html>; }
