import type { ReactNode } from 'react';
import { Container } from '~/components/Container';

type SectionProps = {
   id: string; // anchor id, e.g. "projets" (matches the Navbar link)
   title: string;
   children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
   const titleId = `${id}-title`;

   return (
      // Full-width outer element (room for a background band later),
      // inner Container keeps the text aligned with the Navbar
      <section id={id} aria-labelledby={titleId} className="py-8">
         <Container>
            <h2 id={titleId}>{title}</h2>
            {children}
         </Container>
      </section>
   );
}
