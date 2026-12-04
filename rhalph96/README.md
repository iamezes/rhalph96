# Rhalph 96 — site officiel

Site d'artiste en 4 pages : **Accueil**, **Infos**, **Mes Pensées** (PDF à lire / télécharger), **Contact**.
HTML/CSS/JS pur, aucune installation : il suffit d'héberger ce dossier.

## Tout se modifie dans `js/config.js`
- **Liens** : Spotify, Apple Music, Deezer, YouTube, Audiomack, Instagram, TikTok, e-mail, WhatsApp (`null` = caché).
  Spotify et Deezer pointent pour l'instant vers une recherche : colle le lien de ta page d'artiste.
- **Bio, parcours, sons, clips** (id YouTube = ce qui suit `watch?v=`).
- **Pays qui t'écoutent** : copie-les depuis Spotify for Artists / YouTube Studio, puis passe `paysAConfirmer` à `false`.
- **Pensées** : mets le PDF dans `pensees/` et ajoute une ligne `{ titre, date: "AAAA-MM-JJ", theme, resume, fichier }`.

## Photos
- `assets/img/rhalph.jpg` : photo principale (portrait). Actuellement : sa photo de profil YouTube.
- `assets/img/rhalph-2.jpg` : photo de la page Infos.
- `assets/covers/*.jpg` : pochettes (facultatif, champ `cover` de chaque son).
- `assets/videos/` : images des clips. Les photos viennent de YouTube, Apple Music et Deezer ; ajoute ses photos Instagram dans `galerie` (config.js).
Sans photo, le site affiche une pochette dessinée.

## Mettre en ligne (gratuit)
- **Netlify Drop** : glisser le dossier `rhalph96` sur https://app.netlify.com/drop
- **GitHub Pages** : Settings → Pages → déployer depuis la branche, dossier `/rhalph96` (ou copier le dossier à la racine).
- Nom de domaine conseillé : `rhalph96.com`.

## Tester en local
```
cd rhalph96 && python3 -m http.server 8000   # puis http://localhost:8000
```
