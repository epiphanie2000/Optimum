# Optimum Graphic — site web

Site vitrine d'**Optimum Graphic**, studio graphique et atelier d'impression d'Optimum Group SARL
(Makepe, Montana City, Douala). Adresse prévue : https://graphic.opti-grp.com

Construit avec [Astro](https://astro.build) : un site statique (HTML/CSS), rapide et bien référencé.

## Pages

| Adresse | Contenu |
|---|---|
| `/` | Accueil : accroche, 4 métiers, aperçu du portfolio, méthode |
| `/services` | Identité visuelle, impression, design digital, signalétique et textile |
| `/realisations` | Portfolio |
| `/studio` | Présentation, valeurs, lien avec Optimum Group |
| `/contact` | Formulaire de devis (envoi par WhatsApp ou e-mail) et coordonnées |
| `/mentions-legales` | Mentions légales et données personnelles |

## Modifier le contenu

- **Coordonnées, services, étapes** : `src/data/site.ts`
- **Portfolio** : ajouter les images dans `public/portfolio/`, puis une entrée dans `src/data/realisations.ts`.
  Tant que la liste est vide, le site affiche des emplacements « Réalisations bientôt en ligne ».
- **Couleurs et polices** : `src/styles/global.css` (or du logo `#d4952a`, cyan, magenta, jaune ; Montserrat + Inter)
- **Logo** : `src/components/Logo.astro` contient une version provisoire, à remplacer par le fichier officiel.

## Développement

```bash
npm install
npm run dev      # aperçu local sur http://localhost:4321
npm run build    # génère le site final dans dist/
```

Le contenu de `dist/` (avec son `.htaccess`) est ce qui doit être publié dans `public_html` sur Hostinger.

## Archive

`archive/optimum-tech-2026/` contient l'ancien site Optimum Tech (version compilée) récupéré sur
opti-grp.com le 4 décembre 2026, conservé pour référence et pour réutiliser ses images.
