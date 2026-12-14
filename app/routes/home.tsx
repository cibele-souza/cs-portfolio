import { content } from '~/data/content.fr';

export default function Home() {
   return (
      <>
         <title>{content.home.title}</title>
         <meta name="description" content={content.home.metaDescription} />
         <main>
            <h1>Portfolio en construction</h1>
         </main>
      </>
   );
}
