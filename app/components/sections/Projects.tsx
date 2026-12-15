import { content } from '~/data/content.fr';

export function Projects() {
   const { title, intro } = content.home.projects;

   return (
      // id matches the Navbar link "/#projets"
      <section id="projets" aria-labelledby="projets-title">
         <h2 id="projets-title">{title}</h2>
         <p>{intro}</p>
         {/* Project cards: Milestone 5 */}
      </section>
   );
}
