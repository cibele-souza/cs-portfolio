export const content = {
   siteName: 'Cibele Souza',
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
      title: 'Cibele Souza | Développeuse web',
   },
   projectPage: {
      backLink: 'Retour aux projets',
   },
};
