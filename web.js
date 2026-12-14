/* Parcours « Créer un site web : HTML et CSS » (SNT 2nde) — cours + exercices vérifiés automatiquement. PAS NOTÉ.
 *
 * Types d'exercices :
 *  - "code"  : l'élève écrit du HTML (et du CSS) ; l'aperçu se met à jour en direct ; « Vérifier » lance les tests.
 *  - "lire"  : jeu du renard mouillé (partie 1) : on joue le navigateur ; choisir le bon rendu.
 *  - "qcm"   : question à choix.
 * Fichiers : le CSS de l'onglet « style.css » ne s'applique que si le HTML le relie avec <link rel="stylesheet" href="…">,
 * comme sur un vrai ordinateur. Les images (fichiers) n'existent que là où l'exercice les range.
 * Tests (code) : { s: sélecteur, n: nombre exact, min: nombre minimum, t: texte contenu, a: {attribut: expression},
 *                  st: {propriété CSS: valeur attendue}, charge: true (image affichée), src: /regex/ sur le HTML,
 *                  css: /regex/ sur le CSS, pas: /regex/ interdite dans le HTML, m: message si raté } */
(function () {
  const IMG = (texte, couleur) => ({ img: texte, couleur });
  const LIEN = '<link rel="stylesheet" href="style.css">\n';

  const PARCOURS_WEB = [
  {
    id: "w1", titre: "Le principe des balises", notion: "balise ouvrante, fermante, imbrication",
    cours: [
      { t: "<p>Une page web est écrite en <strong>HTML</strong> (<em>HyperText Markup Language</em>). Le HTML ne sert pas à calculer : il <strong>décrit le contenu</strong> de la page (ceci est un titre, ceci est un paragraphe, ceci est une image…).</p><p>On le fait avec des <strong>balises</strong>. Une balise s'écrit entre chevrons <code>&lt; &gt;</code>. La plupart vont par deux : une balise <strong>ouvrante</strong> <code>&lt;p&gt;</code> et une balise <strong>fermante</strong> <code>&lt;/p&gt;</code> (avec une barre <code>/</code>). Tout ce qui est entre les deux forme un <strong>élément</strong>.</p>" },
      { ex: { html: "<p>Bonjour, je suis un paragraphe.</p>" }, legende: "Le navigateur lit le code et l'affiche : on ne voit jamais les balises, seulement leur effet." },
      { t: "<p><strong>Imbrication</strong> : on peut mettre des balises dans d'autres balises. Règle d'or : <strong>la dernière balise ouverte est la première fermée</strong> (comme des poupées russes).</p>" },
      { ex: { html: "<p>Ce produit est <strong>vraiment</strong> génial !</p>" }, legende: "<code>&lt;strong&gt;</code> est ouvert puis fermé à l'intérieur du paragraphe." },
      { t: "<p>Quelques balises sont <strong>orphelines</strong> (pas de fermante), comme <code>&lt;img&gt;</code> (image) ou <code>&lt;br&gt;</code> (retour à la ligne).</p><p>Le navigateur <strong>ignore les retours à la ligne et les espaces en trop</strong> du code : pour changer de ligne, il faut une balise.</p>" },
      { ex: { html: "<p>Un      deux\ntrois</p>\n<p>quatre<br>cinq</p>" }, legende: "Les espaces et le retour à la ligne du code ne comptent pas ; <code>&lt;br&gt;</code> et un nouveau <code>&lt;p&gt;</code>, si." }
    ],
    exercices: [
      { id: "w1e1", titre: "La balise fermante", type: "qcm", enonce: "<p>Comment s'écrit la balise <strong>fermante</strong> d'un paragraphe ?</p>",
        choix: ["</p>", "<p/>", "<\\p>", "<fin p>"], code: true, bonne: 0, explication: "La balise fermante reprend le nom de la balise, précédé d'une barre oblique : </p>." },
      { id: "w1e2", titre: "Mon premier paragraphe", type: "code", enonce: "<p>Mets le texte <code>Bonjour le monde</code> dans un <strong>paragraphe</strong>.</p>",
        html: "Bonjour le monde\n", tests: [{ s: "p", min: 1, t: "Bonjour le monde", m: "Il faut un paragraphe <p>…</p> qui contient « Bonjour le monde »." }],
        indices: ["Un paragraphe commence par <p> et finit par </p>."] },
      { id: "w1e3", titre: "En gras et en italique", type: "code", enonce: "<p>Dans la phrase, mets <code>attention</code> en <strong>gras</strong> avec <code>&lt;strong&gt;</code> et <code>chaud</code> en <em>italique</em> avec <code>&lt;em&gt;</code>.</p>",
        html: "<p>Faites attention, le plat est chaud.</p>\n",
        tests: [{ s: "p strong", n: 1, t: "attention", m: "« attention » doit être entre <strong> et </strong>, dans le paragraphe." }, { s: "p em", n: 1, t: "chaud", m: "« chaud » doit être entre <em> et </em>, dans le paragraphe." }],
        indices: ["Faites <strong>attention</strong>…"] },
      { id: "w1e4", titre: "Les poupées russes", type: "code", enonce: "<p>Ce code est mal imbriqué : la balise <code>&lt;strong&gt;</code> est fermée <strong>après</strong> le paragraphe. Corrige-le.</p>",
        html: "<p>C'est <strong>très important</p></strong>\n",
        tests: [{ src: "<strong>\\s*très important\\s*</strong>\\s*</p>", m: "La dernière balise ouverte (strong) doit être fermée en premier : …</strong></p>" }, { s: "p strong", n: 1, m: "Le texte en gras doit rester dans le paragraphe." }],
        indices: ["On ferme dans l'ordre inverse de l'ouverture : d'abord </strong>, puis </p>."] },
      { id: "w1e5", titre: "Les retours à la ligne", type: "qcm", enonce: "<p>Dans le code HTML, on écrit <code>Bonjour</code>, on appuie sur Entrée, puis on écrit <code>Salut</code>, le tout dans un seul paragraphe. Qu'affiche le navigateur ?</p>",
        choix: ["Bonjour Salut, sur une seule ligne", "Bonjour, puis Salut sur la ligne suivante", "Une erreur", "Seulement Bonjour"], bonne: 0, explication: "Le navigateur ignore les retours à la ligne du code. Pour changer de ligne, il faut <br> ou un nouveau paragraphe." },
      { id: "w1e6", titre: "Deux lignes", type: "code", enonce: "<p>Fais afficher <code>Prix : 12 €</code> et <code>Livraison gratuite</code> sur <strong>deux lignes différentes</strong> (deux paragraphes, ou un <code>&lt;br&gt;</code>).</p>",
        html: "Prix : 12 € Livraison gratuite\n",
        tests: [{ src: "</p>\\s*<p>|<br\\s*/?>", m: "Il faut deux paragraphes, ou une balise <br> entre les deux textes." }, { s: "body", t: "Livraison gratuite", m: "Garde les deux textes." }],
        indices: ["<p>Prix : 12 €</p> puis <p>Livraison gratuite</p>"] }
    ]
  },
  {
    id: "w2", titre: "Les balises essentielles", notion: "structure, titres, listes, liens, images",
    cours: [
      { t: "<p><strong>La structure minimale</strong> : toute page complète a le même squelette. Le <code>&lt;head&gt;</code> contient les informations sur la page (titre de l'onglet, encodage, lien vers le CSS) ; le <code>&lt;body&gt;</code> contient ce qu'on voit.</p>" },
      { code: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Titre de l'onglet</title>\n  </head>\n  <body>\n    Ce qu'on voit sur la page\n  </body>\n</html>" },
      { t: "<table class=\"tab-balises\"><tr><th>Balise</th><th>Rôle</th></tr><tr><td><code>&lt;h1&gt;</code> … <code>&lt;h3&gt;</code></td><td>Titres (h1 = le plus important, un seul par page)</td></tr><tr><td><code>&lt;p&gt;</code></td><td>Paragraphe</td></tr><tr><td><code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code></td><td>Important (gras), mis en valeur (italique)</td></tr><tr><td><code>&lt;ul&gt;</code> + <code>&lt;li&gt;</code></td><td>Liste à puces (<code>&lt;ol&gt;</code> : liste numérotée)</td></tr><tr><td><code>&lt;a href=\"…\"&gt;</code></td><td>Lien</td></tr><tr><td><code>&lt;img src=\"…\" alt=\"…\"&gt;</code></td><td>Image (orpheline)</td></tr><tr><td><code>&lt;div&gt;</code></td><td>Boîte qui regroupe des éléments (pour la mise en page)</td></tr><tr><td><code>&lt;!-- … --&gt;</code></td><td>Commentaire : invisible sur la page</td></tr></table>" },
      { t: "<p>Les <strong>attributs</strong> donnent des précisions dans la balise ouvrante : <code>href</code> (adresse du lien), <code>src</code> (fichier de l'image), <code>alt</code> (texte qui décrit l'image).</p>" },
      { ex: { html: "<h1>Les Glaces Polaires</h1>\n<p>Des glaces <strong>100 % naturelles</strong>.</p>\n<h2>Nos parfums</h2>\n<ul>\n  <li>Vanille</li>\n  <li>Chocolat</li>\n</ul>\n<p><a href=\"https://fr.wikipedia.org/wiki/Crème_glacée\">En savoir plus</a></p>\n<img src=\"glace.png\" alt=\"Une glace\">" }, fichiers: { "glace.png": IMG("glace.png", "#f6a6b2") }, legende: "Titres, paragraphe, liste, lien et image." }
    ],
    exercices: [
      { id: "w2e1", titre: "Le squelette", type: "code", complet: true, enonce: "<p>Écris la <strong>structure minimale</strong> d'une page dont le titre de l'onglet est <code>Ma boutique</code>, avec dans la page un titre <code>&lt;h1&gt;</code> <code>Bienvenue</code>.</p>",
        html: "",
        tests: [{ src: "<!DOCTYPE html>", m: "La page commence par <!DOCTYPE html>." }, { src: "<html[^>]*>[\\s\\S]*</html>", m: "Tout est entre <html> et </html>." }, { src: "<head>[\\s\\S]*</head>", m: "Il faut une partie <head>…</head>." }, { src: "<meta\\s+charset=\"?utf-8\"?", m: "Dans le head : <meta charset=\"utf-8\">." }, { src: "<title>\\s*Ma boutique\\s*</title>", m: "Le titre de l'onglet : <title>Ma boutique</title>, dans le head." }, { src: "<body>[\\s\\S]*</body>", m: "Il faut une partie <body>…</body>." }, { s: "body h1", t: "Bienvenue", m: "Dans le body : <h1>Bienvenue</h1>." }],
        indices: ["Recopie le squelette du cours, puis change le titre.", "Le <title> va dans le <head>, le <h1> va dans le <body>."] },
      { id: "w2e2", titre: "Les titres", type: "code", enonce: "<p>Écris un grand titre <code>Les Glaces Polaires</code> (h1), puis deux sous-titres (h2) : <code>Nos parfums</code> et <code>Contact</code>.</p>",
        html: "", tests: [{ s: "h1", n: 1, t: "Les Glaces Polaires", m: "Un seul h1 : « Les Glaces Polaires »." }, { s: "h2", n: 2, m: "Il faut exactement deux h2." }, { s: "h2", t: "Nos parfums", m: "Un h2 « Nos parfums »." }, { s: "h2:last-of-type", t: "Contact", m: "Le second h2 : « Contact »." }],
        indices: ["<h1>Les Glaces Polaires</h1>", "<h2>Nos parfums</h2>"] },
      { id: "w2e3", titre: "La liste à puces", type: "code", enonce: "<p>Sous le titre, fais une <strong>liste à puces</strong> avec <code>Vanille</code>, <code>Chocolat</code> et <code>Fraise</code>.</p>",
        html: "<h2>Nos parfums</h2>\n", tests: [{ s: "ul", n: 1, m: "Une liste à puces commence par <ul> et finit par </ul>." }, { s: "ul > li", n: 3, m: "Il faut 3 éléments <li> dans la liste." }, { s: "ul > li:nth-child(3)", t: "Fraise", m: "Le troisième élément : Fraise." }],
        indices: ["<ul> … </ul> et, dedans, un <li>…</li> par parfum."] },
      { id: "w2e4", titre: "Le lien", type: "code", enonce: "<p>Écris un lien dont le texte est <code>Voir la vidéo</code> et qui mène à <code>https://www.youtube.com</code>.</p>",
        html: "", tests: [{ s: "a", n: 1, m: "Un lien s'écrit avec la balise <a>." }, { s: "a", a: { href: "^https://www\\.youtube\\.com/?$" }, m: "L'adresse va dans l'attribut href=\"https://www.youtube.com\"." }, { s: "a", t: "Voir la vidéo", m: "Le texte cliquable est entre <a …> et </a>." }],
        indices: ["<a href=\"adresse\">texte</a>"] },
      { id: "w2e5", titre: "L'image", type: "code", enonce: "<p>Le fichier <code>glace.png</code> est rangé <strong>à côté</strong> de la page. Affiche-le, avec le texte alternatif <code>Une glace</code>.</p>",
        fichiers: { "glace.png": IMG("glace.png", "#f6a6b2") }, html: "",
        tests: [{ s: "img", n: 1, m: "Une image s'écrit <img src=\"…\" alt=\"…\"> (sans balise fermante)." }, { s: "img", charge: true, m: "L'image ne s'affiche pas : vérifie le nom du fichier dans src (glace.png)." }, { s: "img", a: { alt: "^Une glace$" }, m: "Ajoute alt=\"Une glace\"." }],
        indices: ["<img src=\"glace.png\" alt=\"Une glace\">"] },
      { id: "w2e6", titre: "La fiche produit", type: "code", enonce: "<p>Fabrique la fiche de ce produit :</p><ul><li>un titre h1 <code>Gourde Ice</code> ;</li><li>un paragraphe avec <code>Garde l'eau fraîche 24 h</code>, où <code>24 h</code> est en gras ;</li><li>une liste à puces de 2 caractéristiques (celles que tu veux) ;</li><li>l'image <code>gourde.png</code> (rangée à côté de la page) avec un texte alternatif.</li></ul>",
        fichiers: { "gourde.png": IMG("gourde.png", "#4aa3df") }, html: "",
        tests: [{ s: "h1", n: 1, t: "Gourde Ice", m: "Un h1 « Gourde Ice »." }, { s: "p strong", t: "24 h", m: "« 24 h » en gras (<strong>) dans un paragraphe." }, { s: "ul > li", min: 2, m: "Une liste <ul> avec au moins 2 <li>." }, { s: "img", charge: true, m: "L'image gourde.png doit s'afficher." }, { s: "img", a: { alt: "\\S" }, m: "Ajoute un texte alternatif (alt=\"…\") à l'image." }],
        indices: ["Reprends ce que tu as fait dans les exercices précédents.", "<p>Garde l'eau fraîche <strong>24 h</strong></p>"] }
    ]
  },
  {
    id: "w3", titre: "Le jeu du renard mouillé", notion: "jouer le navigateur, retrouver le code",
    cours: [
      { t: "<p>Dans ce jeu, <strong>tu joues le rôle du navigateur web</strong> 🦊💧.</p><p><strong>Partie 1</strong> : on te donne du code HTML (et parfois du CSS) ; tu dois deviner ce que le navigateur va afficher.</p><p><strong>Partie 2</strong> : on te montre une page affichée ; tu dois retrouver le code qui l'a produite.</p><p>Astuce : lis le code balise par balise, et rappelle-toi que le navigateur <strong>ignore les retours à la ligne</strong> du code et <strong>n'affiche jamais les balises</strong>.</p>" }
    ],
    exercices: [
      { id: "w3e1", titre: "Joue le navigateur (1)", type: "lire", enonce: "<p>Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<h1>Menu</h1>\n<p>Crêpe au <strong>sucre</strong></p>\n<ul>\n  <li>Thé</li>\n  <li>Café</li>\n</ul>" },
        choix: [{ html: "<h1>Menu</h1><p>Crêpe au <strong>sucre</strong></p><ul><li>Thé</li><li>Café</li></ul>" }, { html: "<h1>Menu</h1><p>Crêpe au sucre</p><ul><li>Thé</li><li>Café</li></ul>" }, { html: "<h1>Menu</h1><p>Crêpe au <strong>sucre</strong></p><ol><li>Thé</li><li>Café</li></ol>" }, { html: "<p>Menu</p><p>Crêpe au <strong>sucre</strong></p><ul><li>Thé</li><li>Café</li></ul>" }],
        bonne: 0, explication: "h1 = grand titre, strong = gras, ul = liste à puces (pas numérotée)." },
      { id: "w3e2", titre: "Joue le navigateur (2)", type: "lire", enonce: "<p>Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<p>Bonjour\n\n       tout\n le monde</p>" },
        choix: [{ html: "<p>Bonjour</p><p>tout</p><p>le monde</p>" }, { html: "<p>Bonjour tout le monde</p>" }, { html: "<pre>Bonjour\n\n       tout\n le monde</pre>" }],
        bonne: 1, explication: "Les retours à la ligne et les espaces en trop du code sont ignorés : tout s'affiche sur une ligne, avec un seul espace entre les mots." },
      { id: "w3e3", titre: "Joue le navigateur (3)", type: "lire", enonce: "<p>Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<ul>\n  <li>Fruits\n    <ul>\n      <li>Pomme</li>\n      <li>Kiwi</li>\n    </ul>\n  </li>\n  <li>Légumes</li>\n</ul>" },
        choix: [{ html: "<ul><li>Fruits</li><li>Pomme</li><li>Kiwi</li><li>Légumes</li></ul>" }, { html: "<ul><li>Fruits<ul><li>Pomme</li><li>Kiwi</li></ul></li><li>Légumes</li></ul>" }, { html: "<ul><li>Fruits</li><li>Légumes<ul><li>Pomme</li><li>Kiwi</li></ul></li></ul>" }],
        bonne: 1, explication: "La seconde liste est DANS l'élément « Fruits » : Pomme et Kiwi sont décalés sous Fruits, puis vient Légumes." },
      { id: "w3e4", titre: "Joue le navigateur (4) : CSS", type: "lire", enonce: "<p>Le fichier <code>style.css</code> est relié à la page. Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<h1>Soldes</h1>\n<p>Tout à -50 %</p>", css: "h1 {\n  color: red;\n}\np {\n  text-align: center;\n}" },
        choix: [{ html: "<h1>Soldes</h1><p>Tout à -50 %</p>", css: "h1{color:red}p{text-align:center}" }, { html: "<h1>Soldes</h1><p>Tout à -50 %</p>", css: "h1{text-align:center}p{color:red}" }, { html: "<h1>Soldes</h1><p>Tout à -50 %</p>", css: "h1,p{color:red}" }, { html: "<h1>Soldes</h1><p>Tout à -50 %</p>", css: "" }],
        bonne: 0, explication: "La règle h1 met le titre en rouge ; la règle p centre le paragraphe." },
      { id: "w3e5", titre: "Joue le navigateur (5) : les classes", type: "lire", enonce: "<p>Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<p class=\"prix\">12 €</p>\n<p>Livraison offerte</p>", css: ".prix {\n  background-color: yellow;\n  font-weight: bold;\n}" },
        choix: [{ html: "<p>12 €</p><p>Livraison offerte</p>", css: "p{background-color:yellow;font-weight:bold}" }, { html: "<p>12 €</p><p class=\"x\">Livraison offerte</p>", css: ".x{background-color:yellow;font-weight:bold}" }, { html: "<p class=\"x\">12 €</p><p>Livraison offerte</p>", css: ".x{background-color:yellow;font-weight:bold}" }],
        bonne: 2, explication: ".prix ne s'applique qu'aux éléments qui ont class=\"prix\" : seul le premier paragraphe est surligné et en gras." },
      { id: "w3e6", titre: "Joue le navigateur (6) : une image", type: "lire", enonce: "<p>La page est dans le dossier <code>mon-site</code> ; l'image <code>chat.png</code> est rangée dans <code>mon-site/images</code>. Quel rendu le navigateur affiche-t-il ?</p>",
        code: { html: "<h2>Mon chat</h2>\n<img src=\"chat.png\" alt=\"Mon chat\">" },
        choix: [{ html: "<h2>Mon chat</h2><img src=\"images/chat.png\" alt=\"Mon chat\">", fichiers: { "images/chat.png": IMG("chat.png", "#f0a35e") } }, { html: "<h2>Mon chat</h2><img src=\"introuvable.png\" alt=\"Mon chat\">" }, { html: "<h2>Mon chat</h2>" }],
        bonne: 1, explication: "src=\"chat.png\" cherche l'image à côté de la page, or elle est dans le dossier images : le navigateur affiche une image cassée avec le texte alternatif. Il fallait src=\"images/chat.png\"." },
      { id: "w3e7", titre: "Retrouve le code (1)", type: "code", enonce: "<p>Écris le code qui produit <strong>exactement</strong> ce rendu (regarde bien le gras et l'italique).</p>",
        cible: { html: "<h1>Le Renard</h1>\n<p>Il est <em>mouillé</em> et <strong>content</strong>.</p>" }, html: "",
        tests: [{ s: "h1", n: 1, t: "Le Renard", m: "Le titre est un h1." }, { s: "p em", t: "mouillé", m: "« mouillé » est en italique (em)." }, { s: "p strong", t: "content", m: "« content » est en gras (strong)." }, { s: "p", n: 1, m: "Un seul paragraphe." }],
        indices: ["Commence par le titre, puis le paragraphe."] },
      { id: "w3e8", titre: "Retrouve le code (2)", type: "code", enonce: "<p>Écris le code qui produit ce rendu. Attention : la liste est <strong>numérotée</strong>.</p>",
        cible: { html: "<h2>Recette</h2>\n<ol>\n  <li>Casser les œufs</li>\n  <li>Mélanger</li>\n  <li>Cuire</li>\n</ol>" }, html: "",
        tests: [{ s: "h2", t: "Recette", m: "Le titre est un h2." }, { s: "ol > li", n: 3, m: "Une liste numérotée <ol> avec 3 <li>." }, { s: "ol > li:nth-child(1)", t: "Casser les œufs", m: "Premier élément : Casser les œufs." }, { s: "ul", n: 0, m: "Pas de liste à puces (ul) ici : la liste est numérotée." }],
        indices: ["Liste numérotée : <ol> au lieu de <ul>."] },
      { id: "w3e9", titre: "Retrouve le code (3) : CSS", type: "code", enonce: "<p>Retrouve le HTML <strong>et</strong> le CSS de ce rendu : titre blanc, sur fond vert (<code>green</code>), centré.</p>",
        cible: { html: "<h1>Promo</h1>", css: "h1 {\n  color: white;\n  background-color: green;\n  text-align: center;\n}" }, html: LIEN, css: "",
        tests: [{ s: "h1", t: "Promo", m: "Le titre est un h1 « Promo »." }, { s: "h1", st: { color: "white" }, m: "Le texte du titre est blanc (color)." }, { s: "h1", st: { "background-color": "green" }, m: "Le fond du titre est vert (background-color)." }, { s: "h1", st: { "text-align": "center" }, m: "Le titre est centré (text-align)." }],
        indices: ["Le HTML : <h1>Promo</h1>. Le reste se fait dans style.css.", "h1 { color: white; background-color: green; text-align: center; }"] }
    ]
  },
  {
    id: "w4", titre: "Le CSS : mettre en forme", notion: "règles, sélecteurs, couleurs, classes",
    cours: [
      { t: "<p>Le HTML dit <strong>ce qu'il y a</strong> sur la page ; le <strong>CSS</strong> (<em>Cascading Style Sheets</em>) dit <strong>à quoi ça ressemble</strong> : couleurs, polices, tailles, marges… On l'écrit dans un fichier à part, <code>style.css</code>.</p><p>Une <strong>règle</strong> CSS : un <strong>sélecteur</strong> (à quoi on l'applique), puis entre accolades des <strong>propriétés</strong> et leurs <strong>valeurs</strong>, chacune terminée par un point-virgule.</p>" },
      { code: "h1 {\n  color: navy;              /* couleur du texte */\n  background-color: #ffe08a; /* couleur du fond */\n  text-align: center;        /* centré */\n}" },
      { t: "<table class=\"tab-balises\"><tr><th>Propriété</th><th>Exemple</th></tr><tr><td><code>color</code></td><td><code>color: red;</code> ou <code>color: #e4572e;</code></td></tr><tr><td><code>background-color</code></td><td><code>background-color: lightyellow;</code></td></tr><tr><td><code>font-size</code></td><td><code>font-size: 20px;</code></td></tr><tr><td><code>font-family</code></td><td><code>font-family: Arial, sans-serif;</code></td></tr><tr><td><code>text-align</code></td><td><code>left</code>, <code>center</code>, <code>right</code></td></tr><tr><td><code>width</code></td><td><code>width: 200px;</code> (largeur, par exemple d'une image)</td></tr><tr><td><code>padding</code> / <code>margin</code></td><td>espace intérieur / extérieur : <code>padding: 10px;</code></td></tr><tr><td><code>border</code></td><td><code>border: 2px solid black;</code></td></tr><tr><td><code>border-radius</code></td><td>coins arrondis : <code>border-radius: 8px;</code></td></tr></table>" },
      { t: "<p><strong>Les classes</strong> : pour styler seulement certains éléments, on leur donne une classe en HTML (<code>class=\"promo\"</code>) et on écrit la règle avec un point : <code>.promo { … }</code>.</p>" },
      { ex: { html: LIEN + "<h1>Les Glaces Polaires</h1>\n<p>Glaces artisanales.</p>\n<p class=\"promo\">-20 % ce week-end !</p>", css: "body {\n  font-family: Arial, sans-serif;\n  background-color: #eef7ff;\n}\nh1 {\n  color: #1b4f8a;\n  text-align: center;\n}\n.promo {\n  color: white;\n  background-color: #e4572e;\n  padding: 10px;\n  border-radius: 8px;\n}" }, legende: "Modifie le CSS dans le bac à sable pour voir l'effet de chaque ligne." }
    ],
    exercices: [
      { id: "w4e1", titre: "Un titre en couleur", type: "code", enonce: "<p>Dans <code>style.css</code>, mets le titre <code>h1</code> en bleu (<code>blue</code>).</p>",
        html: LIEN + "<h1>Mon site</h1>\n<p>Bienvenue !</p>\n", css: "",
        tests: [{ s: "h1", st: { color: "blue" }, m: "Le h1 doit être bleu : h1 { color: blue; }" }, { s: "p", st: { color: "black" }, m: "Seul le titre change de couleur." }],
        indices: ["h1 {\n  color: blue;\n}"] },
      { id: "w4e2", titre: "La couleur du fond", type: "code", enonce: "<p>Donne à toute la page (<code>body</code>) la couleur de fond <code>#fdf1d8</code>.</p>",
        html: LIEN + "<h1>Mon site</h1>\n<p>Bienvenue !</p>\n", css: "",
        tests: [{ s: "body", st: { "background-color": "#fdf1d8" }, m: "body { background-color: #fdf1d8; }" }],
        indices: ["Le sélecteur de toute la page est body."] },
      { id: "w4e3", titre: "Taille et police", type: "code", enonce: "<p>Les paragraphes (<code>p</code>) doivent être écrits en <code>20px</code>, avec la police <code>Arial</code>.</p>",
        html: LIEN + "<h1>Mon site</h1>\n<p>Premier paragraphe.</p>\n<p>Second paragraphe.</p>\n", css: "",
        tests: [{ s: "p", st: { "font-size": "20px" }, m: "p { font-size: 20px; }" }, { s: "p", st: { "font-family": "Arial" }, m: "p { font-family: Arial; }" }],
        indices: ["Deux propriétés dans la même règle p { … }, chacune finie par un point-virgule."] },
      { id: "w4e4", titre: "Une classe", type: "code", enonce: "<p>Seul le paragraphe <code>-50 % sur tout !</code> doit être <strong>rouge</strong> (<code>red</code>). Donne-lui la classe <code>promo</code> dans le HTML, puis écris la règle <code>.promo</code> dans le CSS.</p>",
        html: LIEN + "<p>Nouvelle collection</p>\n<p>-50 % sur tout !</p>\n<p>Livraison en 48 h</p>\n", css: "",
        tests: [{ s: "p.promo", n: 1, t: "-50 %", m: "Ajoute class=\"promo\" au bon paragraphe : <p class=\"promo\">." }, { s: "p.promo", st: { color: "red" }, m: "Dans le CSS : .promo { color: red; } (avec un point)." }, { s: "p:not(.promo)", st: { color: "black" }, m: "Les autres paragraphes ne changent pas." }],
        indices: ["HTML : <p class=\"promo\">-50 % sur tout !</p>", "CSS : .promo { color: red; }"] },
      { id: "w4e5", titre: "Un bouton", type: "code", enonce: "<p>Transforme le lien de classe <code>bouton</code> en vrai bouton : fond <code>#e4572e</code>, texte blanc (<code>white</code>), <code>padding</code> de <code>10px</code>, coins arrondis de <code>8px</code>.</p>",
        html: LIEN + "<p><a class=\"bouton\" href=\"#\">Acheter</a></p>\n", css: "",
        tests: [{ s: "a.bouton", st: { "background-color": "#e4572e" }, m: "Fond : background-color: #e4572e;" }, { s: "a.bouton", st: { color: "white" }, m: "Texte : color: white;" }, { s: "a.bouton", st: { "padding-top": "10px", "padding-left": "10px" }, m: "Espace intérieur : padding: 10px;" }, { s: "a.bouton", st: { "border-top-left-radius": "8px" }, m: "Coins arrondis : border-radius: 8px;" }],
        indices: [".bouton { … } avec les quatre propriétés."] },
      { id: "w4e6", titre: "Répare le CSS", type: "code", enonce: "<p>Ce CSS contient <strong>3 erreurs</strong> : rien ne marche comme prévu. Corrige-le : titre vert, paragraphes en 18px, prix en rouge.</p>",
        html: LIEN + "<h1>Boutique</h1>\n<p>Super produit</p>\n<p class=\"prix\">15 €</p>\n", css: "h1 {\n  color: green\n  text-align: center;\n}\np {\n  font-size 18px;\n}\n.prix {\n  color; red;\n}\n",
        tests: [{ s: "h1", st: { color: "green" }, m: "h1 : il manque un point-virgule après green." }, { s: "p", st: { "font-size": "18px" }, m: "p : il manque les deux-points après font-size." }, { s: ".prix", st: { color: "red" }, m: ".prix : entre la propriété et la valeur, il faut deux-points (:), pas un point-virgule." }],
        indices: ["Chaque ligne : propriété, deux-points, valeur, point-virgule.", "color: red;"] },
      { id: "w4e7", titre: "La taille d'une image", type: "code", enonce: "<p>L'image est trop grande. Dans le CSS, donne-lui une largeur (<code>width</code>) de <code>200px</code> et une bordure <code>3px solid black</code>.</p>",
        fichiers: { "produit.png": IMG("produit.png", "#7bc47f") }, html: LIEN + "<h1>Mon produit</h1>\n<img src=\"produit.png\" alt=\"Le produit\">\n", css: "",
        tests: [{ s: "img", st: { width: "200px" }, m: "img { width: 200px; }" }, { s: "img", st: { "border-top-width": "3px", "border-top-style": "solid", "border-top-color": "black" }, m: "img { border: 3px solid black; }" }],
        indices: ["Le sélecteur des images est img."] }
    ]
  },
  {
    id: "w5", titre: "Ranger ses fichiers et lier HTML et CSS", notion: "dossiers, noms de fichiers, chemins, <link>",
    cours: [
      { t: "<p>Sur ton ordinateur, un site est <strong>un dossier</strong> qui contient tous ses fichiers :</p>" },
      { code: "prenom-nom-site/        ← le dossier du site\n├── index.html          ← la page d'accueil\n├── style.css           ← la mise en forme\n└── images/             ← toutes les images\n    ├── logo.png\n    └── produit.jpg" },
      { t: "<p><strong>Règles pour les noms</strong> de dossiers et de fichiers : en <strong>minuscules</strong>, <strong>sans espace</strong> (utilise un tiret <code>-</code>), <strong>sans accent</strong>, avec la bonne <strong>extension</strong> (<code>.html</code>, <code>.css</code>, <code>.png</code>, <code>.jpg</code>). Attention : <code>Logo.PNG</code> et <code>logo.png</code> ne sont pas le même nom pour un serveur web.</p>" },
      { t: "<p><strong>Enregistrer une image</strong> (trouvée ou générée par une IA) : clic droit → <em>Enregistrer l'image sous…</em> → choisis le dossier <code>images</code> <strong>de ton site</strong> → donne un nom simple (<code>produit.png</code>). Vérifie l'extension réelle du fichier (png, jpg, webp…). N'écris jamais un chemin comme <code>C:\\Users\\…\\Bureau\\photo.jpg</code> : il ne marchera que sur ton ordinateur, et plus du tout si tu déplaces le dossier.</p>" },
      { t: "<p><strong>Les chemins relatifs</strong> : on écrit le chemin <strong>à partir du fichier HTML</strong>. L'image <code>logo.png</code> est dans le dossier <code>images</code>, à côté de <code>index.html</code> : on écrit <code>&lt;img src=\"images/logo.png\" alt=\"Logo\"&gt;</code>.</p><p><strong>Lier le HTML et le CSS</strong> : dans le <code>&lt;head&gt;</code> de la page, on ajoute <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>. Sans cette ligne, le CSS n'est jamais lu !</p>" },
      { ex: { html: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Mon produit</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n  </head>\n  <body>\n    <img src=\"images/logo.png\" alt=\"Logo de la marque\">\n  </body>\n</html>" , css: "body {\n  font-family: Arial, sans-serif;\n}\nimg {\n  width: 150px;\n}\n" }, fichiers: { "images/logo.png": IMG("logo.png", "#e4572e") }, legende: "Essaie de casser le lien (href=\"styles.css\") ou le chemin de l'image (src=\"logo.png\") : que se passe-t-il ?" },
      { t: "<p><strong>Travailler sur l'ordinateur</strong> : ouvre <code>index.html</code> et <code>style.css</code> avec un éditeur de texte (Notepad++, VS Code…), et ouvre aussi <code>index.html</code> dans le navigateur (double-clic). Après chaque modification : <strong>Ctrl + S</strong> dans l'éditeur, puis <strong>F5</strong> dans le navigateur.</p>" }
    ],
    exercices: [
      { id: "w5e1", titre: "Un bon nom de fichier", type: "qcm", enonce: "<p>Quel nom de fichier est le bon pour une page de ton site ?</p>",
        choix: ["page-contact.html", "Page Contact.html", "page_contact_é.html", "page-contact.html.txt"], bonne: 0, explication: "En minuscules, sans espace ni accent, avec l'extension .html (et pas .txt cachée derrière)." },
      { id: "w5e2", titre: "Relier la feuille de style", type: "code", enonce: "<p>Le CSS est prêt dans <code>style.css</code>, mais la page ne l'utilise pas. Ajoute dans le <code>&lt;head&gt;</code> la ligne qui relie la page au fichier <code>style.css</code>.</p>",
        complet: true, html: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Ma page</title>\n  </head>\n  <body>\n    <h1>Bonjour</h1>\n  </body>\n</html>\n", css: "h1 {\n  color: purple;\n}\n", cssFige: true,
        tests: [{ src: "<link[^>]*rel=\"?stylesheet", m: "Ajoute <link rel=\"stylesheet\" href=\"style.css\">." }, { src: "<head>[\\s\\S]*<link[^>]*>[\\s\\S]*</head>", m: "La ligne <link …> se met dans le <head>." }, { s: "h1", st: { color: "purple" }, m: "Le CSS n'est pas appliqué : vérifie href=\"style.css\"." }],
        indices: ["<link rel=\"stylesheet\" href=\"style.css\">"] },
      { id: "w5e3", titre: "Le logo dans le dossier images", type: "code", enonce: "<p>Voici les fichiers du site :</p><pre class=\"arbo\">mon-site/\n├── index.html   ← tu écris ici\n└── images/\n    └── logo.png</pre><p>Affiche le logo, avec le texte alternatif <code>Logo</code>.</p>",
        fichiers: { "images/logo.png": IMG("logo.png", "#e4572e") }, html: "",
        tests: [{ s: "img", charge: true, m: "L'image ne s'affiche pas : le chemin part de index.html → images/logo.png." }, { s: "img", a: { alt: "^Logo$" }, m: "Ajoute alt=\"Logo\"." }],
        indices: ["<img src=\"images/logo.png\" alt=\"Logo\">"] },
      { id: "w5e4", titre: "Le chemin cassé", type: "code", enonce: "<p>Lina a écrit le chemin de son image tel qu'il est sur <strong>son</strong> ordinateur. Sur un autre ordinateur, l'image ne s'affiche pas. Corrige le chemin.</p><pre class=\"arbo\">mon-site/\n├── index.html\n└── images/\n    └── glace.jpg</pre>",
        fichiers: { "images/glace.jpg": IMG("glace.jpg", "#f6a6b2") }, html: "<h1>Nos glaces</h1>\n<img src=\"C:\\Users\\Lina\\Bureau\\glace.jpg\" alt=\"Une glace\">\n",
        tests: [{ pas: "C:\\\\", m: "Pas de C:\\… : écris le chemin à partir de index.html." }, { s: "img", charge: true, m: "L'image doit s'afficher : images/glace.jpg." }],
        indices: ["Le chemin relatif part de index.html : images/glace.jpg"] },
      { id: "w5e5", titre: "Quel chemin ?", type: "qcm", enonce: "<p>Le fichier <code>index.html</code> est dans le dossier <code>mon-site</code>. La photo <code>produit.jpg</code> est dans <code>mon-site/images</code>. Que faut-il écrire dans <code>src</code> ?</p>",
        choix: ["images/produit.jpg", "produit.jpg", "mon-site/images/produit.jpg", "C:/mon-site/images/produit.jpg"], bonne: 0, explication: "On part de l'endroit où se trouve index.html (mon-site) : on entre dans images, puis le fichier." },
      { id: "w5e6", titre: "Le CSS dans un dossier", type: "code", enonce: "<p>Ici, le fichier CSS est rangé dans un dossier <code>css</code> :</p><pre class=\"arbo\">mon-site/\n├── index.html   ← tu écris ici\n└── css/\n    └── style.css</pre><p>Ajoute dans le <code>&lt;head&gt;</code> la ligne qui relie la page à ce fichier.</p>",
        complet: true, cssChemin: "css/style.css", cssFige: true, html: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Ma page</title>\n  </head>\n  <body>\n    <h1>Bonjour</h1>\n  </body>\n</html>\n", css: "h1 {\n  color: darkorange;\n}\n",
        tests: [{ src: "<link[^>]*rel=\"?stylesheet", m: "Il faut une ligne <link rel=\"stylesheet\" href=\"…\"> dans le head." }, { s: "h1", st: { color: "darkorange" }, m: "Le CSS n'est pas trouvé : le chemin est css/style.css." }],
        indices: ["href=\"css/style.css\""] },
      { id: "w5e7", titre: "Rien ne change !", type: "qcm", enonce: "<p>Tu as modifié <code>style.css</code> dans ton éditeur, mais rien ne change dans le navigateur. Que vérifies-tu <strong>en premier</strong> ?</p>",
        choix: ["Que j'ai enregistré (Ctrl + S) puis actualisé la page (F5)", "Que j'ai redémarré l'ordinateur", "Que j'ai renommé index.html", "Qu'Internet fonctionne"], bonne: 0, explication: "Le navigateur lit les fichiers enregistrés : il faut enregistrer, puis actualiser la page." },
      { id: "w5e8", titre: "L'image générée par IA", type: "qcm", enonce: "<p>Tu as fait générer l'image de ton produit par une IA. Que fais-tu pour l'utiliser dans ton site ?</p>",
        choix: ["Je l'enregistre dans le dossier images de mon site avec un nom simple (produit.png), puis j'écris src=\"images/produit.png\"", "Je la laisse dans Téléchargements et j'écris son chemin C:\\Users\\…", "Je fais une capture d'écran et je la colle dans index.html", "Je copie l'adresse de la conversation avec l'IA dans src"], bonne: 0, explication: "Toutes les images du site vont dans son dossier images, avec un nom simple ; le chemin est relatif." }
    ]
  }];

  window.PARCOURS_WEB = PARCOURS_WEB;
  window.WEB_IMG = IMG;
})();
