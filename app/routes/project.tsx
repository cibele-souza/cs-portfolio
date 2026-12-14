import { Link } from 'react-router';
import { content } from '~/data/content.fr';
import type { Route } from './+types/project';

export default function Project({ params }: Route.ComponentProps) {
   return (
      <>
         <title>{`${params.slug} | ${content.siteName}`}</title>
         <main className="mx-auto max-w-5xl px-6 py-12">
            <Link to="/#projets" className="underline hover:text-primary">
               {content.projectPage.backLink}
            </Link>
            <h1 className="mt-6 text-3xl">{params.slug}</h1>
         </main>
      </>
   );
}
