import { content } from '~/data/content.fr';
import { Hero } from '~/components/sections/Hero';
import { Projects } from '~/components/sections/Projects';
import { About } from '~/components/sections/About';
import { Contact } from '~/components/sections/Contact';

export default function Home() {
   return (
      <>
         <title>{content.home.title}</title>
         <meta name="description" content={content.home.metaDescription} />
         <main>
            <Hero />
            <Projects />
            <About />
            <Contact />
         </main>
      </>
   );
}
