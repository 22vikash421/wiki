'use client';
import { ThemeProvider } from 'next-themes';
import { AuthProvider } from '@/lib/hooks/use-auth';
export function AppProviders({ children }: { children: React.ReactNode }) { return <ThemeProvider attribute="class" defaultTheme="system" enableSystem><AuthProvider>{children}</AuthProvider></ThemeProvider>; }
