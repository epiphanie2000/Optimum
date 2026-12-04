# Optimum Tech — site opti-grp.com

Copie du site actuellement en ligne sur https://opti-grp.com, récupérée le 4 décembre 2026
depuis l'hébergement Hostinger (`public_html` du domaine opti-grp.com).

## Contenu

Il s'agit de la **version compilée** (build de production Angular) : `index.html`,
`main-3DSSFSX2.js`, `styles-WTQKHY5T.css`. Le code source Angular d'origine (composants,
`angular.json`, etc.) n'était pas présent sur le serveur et n'est donc pas dans ce dépôt.

```
.htaccess          réécriture des routes Angular vers index.html + en-têtes de sécurité/cache
index.html         page d'entrée
main-*.js          application Angular compilée
styles-*.css       styles compilés
assets/            images (editorial, og, clients) et catalogue Optimum Academy 2026 (PDF)
robots.txt, sitemap.xml, favicon.*
```

Non repris : `default.php` (page par défaut Hostinger) et
`OptimumTech_Hostinger_Pret_A_Uploader.zip` (archive identique aux fichiers ci-dessus).

## Déploiement

La racine du dépôt correspond directement à `public_html`. Le fichier `.htaccess` est
indispensable pour que les routes (`/solutions`, `/optimum-academie`, `/contact`) ne
renvoient pas d'erreur 404.
