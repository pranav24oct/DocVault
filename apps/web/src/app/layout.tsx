import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = {
  title: 'DocVault — Privacy-First Document Expiry Tracker',
  description: 'Open-source, self-hosted document expiry tracker powered by local AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <header className="border-b border-border bg-card">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>DocVault</span>
            </div>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
              Local-First Vault
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">{children}</main>

        <footer className="border-t border-border bg-card/50">
          <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4 text-xs text-muted-foreground sm:px-6">
            <span>DocVault · Self-hosted &amp; encrypted</span>
            <span>API status: pending Step 1 wiring</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
