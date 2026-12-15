import { Link } from 'react-router';
import { content } from '~/data/content.fr';
import { Container } from '../Container';

export function Hero() {
   const { photoAlt, intro, projectsButton, emailButtonLabel } =
      content.home.hero;
   const linkedin = content.social.find((s) => s.id === 'linkedin');

   return (
      <section aria-labelledby="hero-title">
         <Container>
            {/* Photo placeholder: layout comes in step 3 */}
            <img src="/images/placeholder.svg" alt={photoAlt} />
            <h1 id="hero-title">{content.siteName}</h1>
            <p>{intro}</p>
            <Link to={projectsButton.href}>{projectsButton.label}</Link>
            {linkedin && (
               <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
               >
                  {linkedin.label}
               </a>
            )}
            <a href={`mailto:${content.email}`}>{emailButtonLabel}</a>
         </Container>
      </section>
   );
}
