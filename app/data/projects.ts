export type Project = {
   slug: string;
   title: string;
   summary: string;
   image: { src: string; alt: string };
   isDemo: boolean;
   objective: string;
   solution: string;
   highlights: string[];
   technologies: string[];
   siteUrl?: string;
   githubUrl?: string;
};

const placeholderImage = {
   src: '/images/placeholder.svg',
   alt: 'Image du projet à venir',
};

export const projects: Project[] = [
   {
      slug: 'projet-1',
      title: 'Projet 1',
      summary: 'Courte description du projet 1.',
      image: placeholderImage,
      isDemo: false,
      objective: 'Le besoin auquel ce projet répond.',
      solution: 'Ce qui a été conçu et développé.',
      highlights: ['Point clé 1', 'Point clé 2', 'Point clé 3'],
      technologies: ['React', 'TypeScript'],
      siteUrl: 'https://example.com', // placeholder
      githubUrl: 'https://github.com/', // placeholder
   },
   {
      slug: 'projet-2',
      title: 'Projet 2',
      summary: 'Courte description du projet 2.',
      image: placeholderImage,
      isDemo: true,
      objective: 'Le besoin auquel ce projet répond.',
      solution: 'Ce qui a été conçu et développé.',
      highlights: ['Point clé 1', 'Point clé 2'],
      technologies: ['HTML', 'CSS'],
      siteUrl: 'https://example.com', // placeholder
      githubUrl: 'https://github.com/', // placeholder
   },
   {
      slug: 'projet-3',
      title: 'Projet 3',
      summary: 'Courte description du projet 3.',
      image: placeholderImage,
      isDemo: false,
      objective: 'Le besoin auquel ce projet répond.',
      solution: 'Ce qui a été conçu et développé.',
      highlights: ['Point clé 1', 'Point clé 2'],
      technologies: ['React'],
   },
];
