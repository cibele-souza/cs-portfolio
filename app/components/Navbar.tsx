import { Link } from 'react-router';
import { content } from '~/data/content.fr';

export function Navbar() {
   const { ariaLabel, links } = content.layout.navbar;
   const name = content.siteName;

   return (
      <header className="sticky top-0 z-10 border-b border-secondary bg-background">
         <nav
            aria-label={ariaLabel}
            className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4"
         >
            <Link to="/" className="font-heading text-xl hover:text-primary">
               {name}
            </Link>

            <ul className="flex gap-6">
               {links.map((link) => (
                  <li key={link.href}>
                     <Link to={link.href} className="hover:text-primary">
                        {link.label}
                     </Link>
                  </li>
               ))}
            </ul>
         </nav>
      </header>
   );
}
