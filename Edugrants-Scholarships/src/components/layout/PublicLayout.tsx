import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface PublicLayoutProps {
  children: ReactNode;
  transparentHeader?: boolean;
}

export function PublicLayout({
  children,
  transparentHeader = false,
}: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F9FF]">
      <div className={transparentHeader ? 'relative z-40' : 'bg-[#F5F9FF]'}>
        {transparentHeader && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2F80ED]/90 via-[#69B3F0]/60 to-transparent"
          />
        )}
        <Navbar />
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
