export const site = {
  name: 'Optimum Graphic',
  group: 'Optimum Group SARL',
  tagline: 'Créativité · Qualité · Impression · Impact',
  description:
    "Optimum Graphic conçoit et produit votre image à Douala : identité visuelle, impression, design digital, enseignes et textile personnalisé.",
  address: 'Makepe, Montana City, Douala, Cameroun',
  email: 'infos@opti-grp.com',
  phones: [
    { label: '+237 694 833 734', tel: '+237694833734', whatsapp: true },
    { label: '+237 699 60 28 51', tel: '+237699602851' },
    { label: '+237 676 88 13 64', tel: '+237676881364' },
  ],
  whatsapp: '237694833734',
};

export const waLink = (text = 'Bonjour Optimum Graphic, je souhaite un devis.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/studio', label: 'Le studio' },
  { href: '/contact', label: 'Contact' },
];

export const services = [
  {
    slug: 'identite-visuelle', num: '01', color: 'c',
    title: 'Identité visuelle',
    short: 'Logos, chartes graphiques et papeterie qui donnent un visage clair à votre marque.',
    items: ['Création de logo', 'Charte graphique', 'Cartes de visite', 'Papier à en-tête et factures', 'Refonte d’identité'],
  },
  {
    slug: 'impression', num: '02', color: 'm',
    title: 'Impression',
    short: 'Du flyer à la bâche grand format : on prépare vos fichiers et on imprime.',
    items: ['Flyers et affiches', 'Brochures et catalogues', 'Bâches et kakémonos', 'Calendriers et agendas', 'Objets publicitaires'],
  },
  {
    slug: 'design-digital', num: '03', color: 'y',
    title: 'Design digital',
    short: 'Des visuels pensés pour les écrans : réseaux sociaux, bannières, présentations et vidéo.',
    items: ['Visuels réseaux sociaux', 'Bannières web et publicités', 'Présentations', 'Maquettes d’interfaces', 'Motion design'],
  },
  {
    slug: 'signaletique-textile', num: '04', color: 'g',
    title: 'Signalétique et textile',
    short: 'Votre marque dans la rue et sur vos équipes : enseignes, vitrines, véhicules et tenues.',
    items: ['Enseignes et panneaux', 'Habillage de vitrines', 'Habillage de véhicules', 'T-shirts et polos personnalisés', 'Tenues d’équipe'],
  },
];

export const steps = [
  { t: 'On écoute', d: 'Votre activité, votre cible, votre budget et vos délais. Par téléphone, WhatsApp ou au studio.' },
  { t: 'On propose', d: 'Des pistes graphiques et un devis clair, avant toute production.' },
  { t: 'On ajuste', d: 'Vos retours sont intégrés jusqu’à la validation du bon à tirer.' },
  { t: 'On livre', d: 'Fichiers sources, impressions ou pose : vous recevez un travail prêt à l’emploi.' },
];
