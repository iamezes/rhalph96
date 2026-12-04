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
    accroche: "Rap de rue, récits vrais, émotion brute. Depuis Pointe-Noire.",
  },

  // Tes liens. Mets null pour cacher un réseau.
  // Spotify et Deezer pointent vers une recherche : remplace-les par ton lien d'artiste direct.
  liens: {
    spotify: "https://open.spotify.com/search/Rhalph%2096",
    appleMusic: "https://music.apple.com/ci/artist/rhalph-96/1859959931",
    deezer: "https://www.deezer.com/search/Rhalph%2096",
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
    { quand: "Les débuts", quoi: "Premiers singles sur les plateformes : Transition, Fuck Off, Prada, Rookie." },
    { quand: "Mai 2026", quoi: "Conflit Générationnel, le morceau qui parle aux deux générations." },
    { quand: "Juin 2026", quoi: "Je T'aime, avec Spvrrow, Legendd et Lov Da Beat." },
    { quand: "Collabs", quoi: "Avec le peu qu'on a (Laila) et Mal à la tête (Djam Kiss, Billy D, Legendd)." },
  ],

  // Tes sons. "lien" = où écouter. "cover" = image dans assets/covers/ (facultatif).
  sons: [
    { titre: "Je T'aime", avec: "Spvrrow, Legendd & Lov Da Beat", date: "26 juin 2026", type: "Single",
      lien: "https://music.apple.com/cd/album/je-taime-single/6783525338", cover: null },
    { titre: "Conflit Générationnel", avec: "", date: "22 mai 2026", type: "Single",
      lien: "https://audiomack.com/rhalph-96/song/conflit-generationnel", cover: null },
    { titre: "Rookie", avec: "", date: "", type: "Single",
      lien: "https://music.apple.com/ci/artist/rhalph-96/1859959931", cover: null },
    { titre: "Prada", avec: "", date: "", type: "Single",
      lien: "https://music.apple.com/ci/artist/rhalph-96/1859959931", cover: null },
    { titre: "Fuck Off", avec: "", date: "", type: "Single",
      lien: "https://www.shazam.com/song/6764538514/fk-off", cover: null },
    { titre: "Transition", avec: "", date: "", type: "Single + clip",
      lien: "https://www.shazam.com/song/1869019025/transition/music-video", cover: null },
    { titre: "Mal à la tête", avec: "Djam Kiss, Billy D, Legendd & Lov Da Beat", date: "", type: "Featuring",
      lien: "https://music.apple.com/ug/album/mal-%C3%A0-la-t%C3%AAte-single/1872057819", cover: null },
    { titre: "Avec le peu qu'on a", avec: "Laila", date: "", type: "Featuring",
      lien: "https://www.youtube.com/watch?v=10WIHfMLbfs", cover: null },
  ],

  // Clips YouTube : l'id est la partie après "watch?v=" dans le lien.
  videos: [
    { id: "bxZ5GFpOXh8", titre: "Mal à la tête", artistes: "Djam Kiss ft. Billy D, Legendd, Rhalph 96 & Lov Da Beat" },
    { id: "10WIHfMLbfs", titre: "Avec le peu qu'on a", artistes: "Laila ft. Rhalph 96" },
    { id: null, titre: "Transition", artistes: "Rhalph 96 — clip officiel",
      lien: "https://www.shazam.com/song/1869019025/transition/music-video" },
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
