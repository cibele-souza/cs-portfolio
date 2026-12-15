import { content } from '~/data/content.fr';
import { Section } from '~/components/Section';

export function Projects() {
   const { title, intro } = content.home.projects;

   return (
      <Section id="projets" title={title}>
         <p>{intro}</p>
         {/* Project cards: Milestone 5 */}
      </Section>
   );
}
