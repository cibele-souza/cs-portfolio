export const content = {
   siteName: 'Cibele Souza',
   email: 'contact@example.com', // placeholder
   social: [
      {
         id: 'linkedin' as const,
         label: 'LinkedIn',
         href: 'https://www.linkedin.com/', // placeholder
      },
      {
         id: 'github' as const,
         label: 'GitHub',
         href: 'https://github.com/', // placeholder
      },
   ],
   layout: {
      navbar: {
         ariaLabel: 'Navigation principale',
         links: [
            { label: 'Projets', href: '/#projets' },
            { label: 'Qui suis-je', href: '/#qui-suis-je' },
            { label: 'Me contacter', href: '/#contact' },
         ],
      },
   },
   home: {
      title: 'Cibele Souza | Solutions numériques simples',
      metaDescription:
         'Ingénieure devenue développeuse, je crée des solutions numériques simples pour les indépendants, les petites entreprises et les particuliers.',
      hero: {
         photoAlt: 'Portrait de Cibele Souza',
         intro: 'Ingénieure devenue développeuse, je crée des solutions numériques qui simplifient l’organisation des indépendants et des petites entreprises, et le quotidien des particuliers.',
         projectsButton: { label: 'Voir mes projets', href: '/#projets' },
         emailButtonLabel: 'M’écrire',
      },
      projects: {
         title: 'Projets',
         intro: 'Chaque projet part d’un besoin concret. En voici quelques-uns.',
      },
      about: {
         title: 'Qui suis-je',
         approach: [
            'Je commence par vous écouter pour comprendre votre activité et ce qui vous prend du temps.',
            'Je vous propose ensuite une solution simple, que nous validons ensemble avant de la construire.',
            'Je vous explique chaque étape avec des mots clairs.',
         ],
         journey: {
            title: 'Parcours',
            steps: [
               'Métier précédent 1',
               'Métier précédent 2',
               'Ingénieure développeuse',
            ],
            summary:
               'Ce que mon expérience apporte à votre projet (texte à venir).',
            education: {
               title: 'Formation',
               items: ['Diplôme ou formation 1', 'Diplôme ou formation 2'],
            },
         },
         skills: {
            title: 'Compétences',
            groups: [
               {
                  title: 'Créer votre solution',
                  items: ['HTML', 'CSS', 'React', 'TypeScript'],
               },
               {
                  title: 'Préparer son apparence',
                  items: ['Figma'],
               },
               {
                  title: 'Mener le projet',
                  items: ['Gestion de projet', 'Git'],
               },
            ],
         },
      },
      contact: {
         title: 'Me contacter',
         intro: 'Vous avez un projet ou une question ? Écrivez-moi, je serai ravie d’en discuter avec vous.',
         cv: { label: 'Télécharger mon CV', href: '/cv-cibele-souza.pdf' },
      },
   },
   projectPage: {
      backLink: 'Retour aux projets',
      demoLabel: 'Démonstration',
      objectiveTitle: 'Objectif',
      solutionTitle: 'Réalisation',
      highlightsTitle: 'Points clés',
      technologiesTitle: 'Technologies',
      siteLink: 'Visiter le site',
      githubLink: 'Voir le code sur GitHub',
   },
};
