import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { content } from '~/data/content.fr';

const icons = { linkedin: FaLinkedin, github: FaGithub };

export function Footer() {
   const year = new Date().getFullYear();

   return (
      <footer className="border-t border-secondary">
         <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <p>{`© ${year} ${content.navbar.name}`}</p>

            <ul className="flex gap-6">
               {content.social.map((item) => {
                  const Icon = icons[item.id];

                  return (
                     <li key={item.id}>
                        <a
                           href={item.href}
                           target="_blank"
                           rel="noreferrer"
                           className="flex items-center gap-2 hover:text-primary"
                        >
                           <Icon aria-hidden="true" />
                           {item.label}
                        </a>
                     </li>
                  );
               })}
            </ul>
         </div>
      </footer>
   );
}
