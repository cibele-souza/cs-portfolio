import { content } from '~/data/content.fr';

export function Contact() {
   const { title, intro, cv } = content.home.contact;

   return (
      <section id="contact" aria-labelledby="contact-title">
         <h2 id="contact-title">{title}</h2>
         <p>{intro}</p>
         <a href={`mailto:${content.email}`}>{content.email}</a>
         {content.social.map((link) => (
            <a
               key={link.id}
               href={link.href}
               target="_blank"
               rel="noopener noreferrer"
            >
               {link.label}
            </a>
         ))}
         {/* `download` hints to the browser to save the file, not open it */}
         <a href={cv.href} download>
            {cv.label}
         </a>
      </section>
   );
}
