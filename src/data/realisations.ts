// Réalisations du portfolio.
// Ajouter une image dans public/portfolio/ puis une entrée ici, par exemple :
// { titre: 'Identité visuelle', client: 'Nom du client', categorie: 'Identité visuelle', image: '/portfolio/mon-projet.webp', alt: 'Logo et cartes de visite pour …' },
export interface Realisation { titre: string; client?: string; categorie: string; image: string; alt: string }

export const realisations: Realisation[] = [];
