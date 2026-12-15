import type { ReactNode } from 'react';

// The site's centred column: same width and side padding as the Navbar and Footer
export function Container({ children }: { children: ReactNode }) {
   return <div className="site-column">{children}</div>;
}
