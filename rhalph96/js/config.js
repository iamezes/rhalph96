/* =====================================================================
   RHALPH 96 — FICHIER DE CONTENU
   Tout le texte, les sons, les vidéos et les PDF du site se modifient ICI.
   Pas besoin de toucher au reste du code.
   ===================================================================== */
window.R96 = {
  artiste: {
    nom: "Rhalph 96",
    ville: "Pointe-Noire",
    pays: "République du Congo",
    // Mets ta photo dans assets/img/ avec ce nom (JPG ou WebP, format portrait).
    // Tant qu'elle n'est pas là, le site affiche une pochette dessinée.
    photo: "assets/img/rhalph.jpg",
    photoInfos: "assets/img/rhalph-2.jpg",
    banniere: "assets/img/banniere.jpg",
    accroche: "Rap de rue, récits vrais, émotion brute. Depuis Pointe-Noire.",
  },

  // Tes liens. Mets null pour cacher un réseau.
  // Spotify pointe vers une recherche : remplace-le par ton lien d'artiste direct.
  liens: {
    spotify: "https://open.spotify.com/search/Rhalph%2096",
    appleMusic: "https://music.apple.com/ci/artist/rhalph-96/1859959931",
    deezer: "https://www.deezer.com/artist/361493412",
    youtube: "https://www.youtube.com/channel/UCQrymCKt2Z12wPxO0lbDfCw",
    audiomack: "https://audiomack.com/rhalph-96",
    instagram: "https://www.instagram.com/rhalph_96",
    tiktok: null,
    email: null,      // ex : "booking@rhalph96.com"
    whatsapp: null,   // ex : "+242060000000"
  },

  bio: [
    "Je suis Rhalph 96, artiste originaire de la République du Congo, et j'écris depuis Pointe-Noire.",
    "Mon rap mélange la rue, le storytelling et l'émotion. J'ai grandi avec Damso et Nekfeu dans les oreilles : une plume tranchante, une énergie brute, et l'envie de dire les choses comme elles sont.",
    "Dans mes textes, je regarde vers l'intérieur et autour de moi : l'introspection d'un côté, ce que vit ma génération de l'autre.",
  ],

  parcours: [
    { quand: "Pointe-Noire", quoi: "Les premières rimes, la ville comme décor et comme sujet." },
    { quand: "Déc. 2025", quoi: "Lancement de la série 9MLIGNE2L'ARRONDISSEMENT6 : #1 en visualiser, puis #2 et #3 sur les plateformes." },
    { quand: "Janv. 2026", quoi: "Transition, premier clip officiel." },
    { quand: "Mai 2026", quoi: "Fuck Off en clip, puis Conflit Générationnel." },
    { quand: "Juin 2026", quoi: "Rookie en clip et Je T'aime avec Spvrrow, Legendd et Lov Da Beat." },
    { quand: "Nov.–déc. 2026", quoi: "Trop À Dire, puis le #4 de la série 9'MLIGNE2L'ARRONDISSEMENT6." },
  ],

  // Tes sons, du plus récent au plus ancien. Le premier s'affiche en « Dernier son ».
  // "cover" = image dans assets/covers/.
  sons: [
    { titre: "9'MLIGNE2L'ARRONDISSEMENT6#4", avec: "", date: "3 déc. 2026", type: "Single",
      lien: "https://www.deezer.com/album/1160975061", cover: "assets/covers/9m4.jpg" },
    { titre: "Trop À Dire", avec: "", date: "21 nov. 2026", type: "Single",
      lien: "https://www.deezer.com/album/1149645791", cover: "assets/covers/trop-a-dire.jpg" },
    { titre: "Je T'aime", avec: "Spvrrow, Legendd & Lov Da Beat", date: "26 juin 2026", type: "Single",
      lien: "https://music.apple.com/cd/album/je-taime-single/6783525338", cover: "assets/covers/je-taime.jpg" },
    { titre: "Rookie", avec: "", date: "12 juin 2026", type: "Single + clip",
      lien: "https://www.deezer.com/album/1001593931", cover: "assets/covers/rookie.jpg" },
    { titre: "Conflit Générationnel", avec: "", date: "22 mai 2026", type: "Single",
      lien: "https://www.deezer.com/album/987024161", cover: "assets/covers/conflit.jpg" },
    { titre: "Fuck Off", avec: "", date: "1er mai 2026", type: "Single + clip",
      lien: "https://www.deezer.com/album/972050741", cover: "assets/covers/fuck-off.jpg" },
    { titre: "Transition", avec: "", date: "23 janv. 2026", type: "Single + clip",
      lien: "https://www.deezer.com/album/897376202", cover: "assets/covers/transition.jpg" },
    { titre: "9MLIGNE2L'ARRONDISSEMENT6#3", avec: "", date: "29 déc. 2025", type: "Single",
      lien: "https://www.deezer.com/album/882894782", cover: "assets/covers/9m3.jpg" },
    { titre: "9MLIGNE2L'ARRONDISSEMENT6#2", avec: "", date: "16 déc. 2025", type: "Single",
      lien: "https://www.deezer.com/album/875987042", cover: "assets/covers/9m2.jpg" },
    { titre: "Prada", avec: "sur le projet 24.5 MHz - TX", date: "2026", type: "Featuring",
      lien: "https://music.apple.com/ci/artist/rhalph-96/1859959931", cover: "assets/covers/prada.jpg" },
    { titre: "À la Base (Version Acoustique)", avec: "Lov Da Beat, Ouzbekoff & Legendd", date: "2026", type: "Featuring",
      lien: "https://music.apple.com/ci/artist/rhalph-96/1859959931", cover: "assets/covers/a-la-base.jpg" },
    { titre: "Avec le peu qu'on a", avec: "Laila", date: "2026", type: "Featuring",
      lien: "https://www.youtube.com/watch?v=10WIHfMLbfs", cover: "assets/covers/avec-le-peu.jpg" },
    { titre: "Mal à la tête", avec: "Djam Kiss, Billy D, Legendd & Lov Da Beat", date: "", type: "Featuring",
      lien: "https://music.apple.com/ug/album/mal-%C3%A0-la-t%C3%AAte-single/1872057819", cover: null },
  ],

  // Clips YouTube : l'id est la partie après "watch?v=" dans le lien. "thumb" = image locale.
  videos: [
    { id: "Vsf9ItRGF3c", titre: "Rookie", artistes: "Clip officiel", thumb: "assets/videos/Vsf9ItRGF3c.jpg" },
    { id: "a85gUSwXCX8", titre: "Fvck Off", artistes: "Clip officiel", thumb: "assets/videos/a85gUSwXCX8.jpg" },
    { id: "BEfNinhQ6X0", titre: "Transition", artistes: "Clip officiel", thumb: "assets/videos/BEfNinhQ6X0.jpg" },
    { id: "KZdZAJvJpCc", titre: "9'MLIGNE2L'ARRONDISSEMENT6#3", artistes: "Visuel", thumb: "assets/videos/KZdZAJvJpCc.jpg" },
    { id: "N13eQ4ZJbCE", titre: "9MLIGNE2L'ARRONDISSEMENT6#2", artistes: "Visualiser", thumb: "assets/videos/N13eQ4ZJbCE.jpg" },
    { id: "6xF6qggmDoE", titre: "9MLIGNE2L'ARRONDISSEMENT6#1", artistes: "Visualiser", thumb: "assets/videos/6xF6qggmDoE.jpg" },
    { id: "bxZ5GFpOXh8", titre: "Mal à la tête", artistes: "Djam Kiss ft. Billy D, Legendd, Rhalph 96 & Lov Da Beat", thumb: "assets/videos/bxZ5GFpOXh8.jpg" },
    { id: "10WIHfMLbfs", titre: "Avec le peu qu'on a", artistes: "Laila ft. Rhalph 96", thumb: "assets/videos/10WIHfMLbfs.jpg" },
  ],

  // Galerie photo de l'accueil (ajoute tes photos Instagram dans assets/img/ et une ligne ici).
  galerie: [
    { src: "assets/img/rhalph-2.jpg", legende: "Rhalph 96" },
    { src: "assets/img/rhalph-carre.jpg", legende: "Rhalph 96" },
    { src: "assets/videos/a85gUSwXCX8.jpg", legende: "Clip Fvck Off" },
    { src: "assets/covers/transition.jpg", legende: "Transition" },
    { src: "assets/videos/BEfNinhQ6X0.jpg", legende: "Clip Transition" },
    { src: "assets/covers/trop-a-dire.jpg", legende: "Trop À Dire" },
    { src: "assets/videos/Vsf9ItRGF3c.jpg", legende: "Clip Rookie" },
    { src: "assets/covers/fuck-off.jpg", legende: "Fuck Off" },
    { src: "assets/videos/6xF6qggmDoE.jpg", legende: "9MLIGNE2L'ARRONDISSEMENT6#1" },
    { src: "assets/covers/conflit.jpg", legende: "Conflit Générationnel" },
    { src: "assets/videos/N13eQ4ZJbCE.jpg", legende: "9MLIGNE2L'ARRONDISSEMENT6#2" },
    { src: "assets/covers/rookie.jpg", legende: "Rookie" },
    { src: "assets/videos/Q1l52GFgNkw.jpg", legende: "Avec l'équipe" },
    { src: "assets/covers/9m4.jpg", legende: "9'MLIGNE2L'ARRONDISSEMENT6#4" },
  ],

  // Pays qui t'écoutent : copie-les depuis Spotify for Artists / YouTube Studio / Audiomack.
  // Tant que "paysAConfirmer" vaut true, une petite mention s'affiche sous la carte.
  paysAConfirmer: true,
  pays: [
    { nom: "Congo-Brazzaville", code: "CG", maison: true },
    { nom: "RD Congo", code: "CD" },
    { nom: "Côte d'Ivoire", code: "CI" },
    { nom: "France", code: "FR" },
    { nom: "Gabon", code: "GA" },
    { nom: "Cameroun", code: "CM" },
    { nom: "Belgique", code: "BE" },
  ],

  // MES PENSÉES — mets tes PDF dans le dossier pensees/ puis ajoute une ligne ici.
  pensees: [
    { titre: "Comment publier mes pensées", date: "2026-12-04", theme: "Mode d'emploi",
      resume: "Le guide pour ajouter tes textes en PDF sur ce site. Supprime cette ligne quand tu as publié ta première pensée.",
      fichier: "pensees/mode-d-emploi.pdf" },
  ],
};
