import { content } from '~/data/content.fr';

export function About() {
   const { title, approach, journey, skills } = content.home.about;

   return (
      <section id="qui-suis-je" aria-labelledby="qui-suis-je-title">
         <h2 id="qui-suis-je-title">{title}</h2>

         {approach.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
         ))}

         <h3>{journey.title}</h3>
         <ol>
            {journey.steps.map((step) => (
               <li key={step}>{step}</li>
            ))}
         </ol>
         <p>{journey.summary}</p>

         <h3>{journey.education.title}</h3>
         <ul>
            {journey.education.items.map((item) => (
               <li key={item}>{item}</li>
            ))}
         </ul>

         <h3>{skills.title}</h3>
         {skills.groups.map((group) => (
            <div key={group.title}>
               <h4>{group.title}</h4>
               <ul>
                  {group.items.map((item) => (
                     <li key={item}>{item}</li>
                  ))}
               </ul>
            </div>
         ))}
      </section>
   );
}
