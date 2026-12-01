/* Python pas à pas — 52 petits exercices progressifs (2nde SNT). PAS NOTÉ. Généré par pasapas.py. */
window.PARCOURS_PASAPAS = [
 {
  "id": "p1",
  "titre": "Afficher un message",
  "notion": "print",
  "rappel": "",
  "cours": "<p><code>print(\"…\")</code> affiche le texte écrit <strong>entre guillemets</strong>. Un <code>print</code> = une ligne. Attention : <code>print</code> s'écrit en minuscules, avec des parenthèses et des guillemets qui s'ouvrent ET se ferment.</p>",
  "exercices": [
   {
    "titre": "Mon premier programme",
    "enonce": "Ce programme est déjà écrit. Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "print(\"Bonjour\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Bonjour"
     }
    ],
    "indices": [
     "Il n'y a rien à changer : exécute, puis vérifie."
    ],
    "id": "p1e1"
   },
   {
    "titre": "Changer le texte",
    "enonce": "Modifie le texte pour afficher exactement :<pre class=\"sortie\">Bonjour la 2nde</pre>",
    "depart": "print(\"Bonjour\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Bonjour la 2nde"
     }
    ],
    "indices": [
     "Change seulement ce qui est entre les guillemets."
    ],
    "id": "p1e2"
   },
   {
    "titre": "Une deuxième ligne",
    "enonce": "Ajoute une ligne pour afficher :<pre class=\"sortie\">Bonjour\nÇa va ?</pre>",
    "depart": "print(\"Bonjour\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Bonjour\nÇa va ?"
     }
    ],
    "indices": [
     "Un deuxième print, sur une nouvelle ligne.",
     "print(\"Ça va ?\")"
    ],
    "id": "p1e3"
   },
   {
    "titre": "Réparer : le guillemet",
    "enonce": "Ce programme a une erreur. Exécute-le, lis le message, puis répare-le pour afficher <code>Salut</code>.",
    "depart": "print(\"Salut)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Salut"
     }
    ],
    "indices": [
     "Compte les guillemets : il en faut deux, un au début et un à la fin du texte."
    ],
    "id": "p1e4"
   },
   {
    "titre": "Réparer : la majuscule",
    "enonce": "Ce programme a une erreur. Répare-le pour afficher <code>Salut</code>.",
    "depart": "Print(\"Salut\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Salut"
     }
    ],
    "indices": [
     "Python fait la différence entre majuscules et minuscules : print s'écrit tout en minuscules."
    ],
    "id": "p1e5"
   },
   {
    "titre": "À toi : trois lignes",
    "enonce": "Écris un programme qui affiche exactement :<pre class=\"sortie\">Je suis en 2nde\nJ'aime la SNT\nFin</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "Je suis en 2nde\nJ'aime la SNT\nFin"
     }
    ],
    "indices": [
     "Trois print, un par ligne.",
     "L'apostrophe de J'aime ne pose pas de problème entre guillemets doubles."
    ],
    "id": "p1e6"
   },
   {
    "titre": "Plus dur : texte et nombre",
    "enonce": "Écris un programme qui affiche :<pre class=\"sortie\">Il fait 22 degrés</pre>Le nombre 22 doit être écrit <strong>sans guillemets</strong>, comme un morceau à part.",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "Il fait 22 degrés"
     }
    ],
    "indices": [
     "Trois morceaux séparés par des virgules : un texte, un nombre, un texte.",
     "Python met un espace entre les morceaux."
    ],
    "exige": [
     {
      "motif": "print\\(\\s*\\\"Il fait\\\"\\s*,\\s*22\\s*,",
      "message": "Écris 22 comme un morceau à part, sans guillemets."
     }
    ],
    "id": "p1e7"
   },
   {
    "titre": "Plus dur : des guillemets dans le texte",
    "enonce": "Affiche exactement (avec les guillemets) :<pre class=\"sortie\">Elle a dit \"Bonjour\"</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "Elle a dit \"Bonjour\""
     }
    ],
    "indices": [
     "Si le texte contient des guillemets doubles, entoure-le avec des apostrophes : print('…')"
    ],
    "id": "p1e8"
   },
   {
    "titre": "Plus dur : une ligne vide",
    "enonce": "Affiche ces trois lignes, avec une <strong>ligne vide</strong> au milieu :<pre class=\"sortie\">Titre\n\nFin</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "Titre\n\nFin"
     }
    ],
    "indices": [
     "Un print() sans rien dedans affiche une ligne vide."
    ],
    "id": "p1e9"
   },
   {
    "titre": "Plus dur : le ticket de caisse",
    "enonce": "Affiche ce ticket. Le total doit être <strong>calculé</strong> par Python (2 + 3) :<pre class=\"sortie\">Pain : 2 €\nLait : 3 €\nTotal : 5 €</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "Pain : 2 €\nLait : 3 €\nTotal : 5 €"
     }
    ],
    "indices": [
     "Les deux premières lignes sont du texte.",
     "Pour la dernière : print(\"Total :\", 2 + 3, \"€\")"
    ],
    "exige": [
     {
      "motif": "2\\s*\\+\\s*3",
      "message": "Fais calculer le total 2 + 3 par Python."
     }
    ],
    "id": "p1e10"
   }
  ]
 },
 {
  "id": "p2",
  "titre": "Calculer",
  "notion": "calculs",
  "rappel": "",
  "cours": "<p>Sans guillemets, Python <strong>calcule</strong> : <code>print(2 + 3)</code> affiche 5. Avec des guillemets, il affiche le texte tel quel : <code>print(\"2 + 3\")</code> affiche 2 + 3. Opérations : <code>+ - * /</code> (<code>*</code> = multiplier, <code>/</code> = diviser).</p>",
  "exercices": [
   {
    "titre": "Python calculatrice",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "print(2 + 3)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "5"
     }
    ],
    "indices": [
     "Rien à changer."
    ],
    "id": "p2e1"
   },
   {
    "titre": "Multiplier",
    "enonce": "Modifie le calcul pour afficher le résultat de <strong>6 fois 7</strong>.",
    "depart": "print(6 + 7)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "42"
     }
    ],
    "indices": [
     "En Python, multiplier s'écrit avec une étoile : *"
    ],
    "id": "p2e2"
   },
   {
    "titre": "Texte ou calcul ?",
    "enonce": "Ce programme affiche <code>4 + 5</code>. Modifie-le pour qu'il affiche le résultat : <code>9</code>.",
    "depart": "print(\"4 + 5\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "9"
     }
    ],
    "indices": [
     "Entre guillemets, c'est du texte : enlève les guillemets."
    ],
    "id": "p2e3"
   },
   {
    "titre": "Diviser",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>. Remarque : une division donne toujours un nombre à virgule (avec un point).",
    "depart": "print(20 / 4)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "5.0"
     }
    ],
    "indices": [
     "Rien à changer : Python écrit 5.0 pour une division."
    ],
    "id": "p2e4"
   },
   {
    "titre": "Texte et calcul",
    "enonce": "Complète pour afficher :<pre class=\"sortie\">Résultat : 24</pre>Le 24 doit être <strong>calculé</strong> par Python (8 fois 3).",
    "depart": "print(\"Résultat :\", )\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Résultat : 24"
     }
    ],
    "indices": [
     "Après la virgule, écris le calcul 8 * 3, sans guillemets."
    ],
    "exige": [
     {
      "motif": "8\\s*\\*\\s*3",
      "message": "Fais calculer 8 * 3 par Python."
     }
    ],
    "id": "p2e5"
   },
   {
    "titre": "Les parenthèses",
    "enonce": "Écris un programme qui affiche le résultat de <strong>(2 + 3) × 4</strong>.",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "20"
     }
    ],
    "indices": [
     "Comme en maths, les parenthèses se calculent d'abord.",
     "print((2 + 3) * 4)"
    ],
    "id": "p2e6"
   }
  ]
 },
 {
  "id": "p3",
  "titre": "Les variables",
  "notion": "variables",
  "rappel": "",
  "cours": "<p>Une <strong>variable</strong> est une boîte avec un nom : <code>age = 15</code> range 15 dans la boîte <code>age</code>. On l'utilise sans guillemets : <code>print(age)</code>. <code>points = points + 5</code> ajoute 5 à ce qu'il y a déjà dans la boîte.</p>",
  "exercices": [
   {
    "titre": "Ma première variable",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "age = 15\nprint(age)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "15"
     }
    ],
    "indices": [
     "Rien à changer : regarde ce qui s'affiche."
    ],
    "id": "p3e1"
   },
   {
    "titre": "Changer la valeur",
    "enonce": "Modifie <strong>une seule ligne</strong> pour que le programme affiche <code>16</code>.",
    "depart": "age = 15\nprint(age)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "16"
     }
    ],
    "indices": [
     "Change le nombre rangé dans la variable."
    ],
    "id": "p3e2"
   },
   {
    "titre": "Calculer un total",
    "enonce": "Complète la 3e ligne pour calculer le prix total de 3 articles à 12 €.",
    "depart": "prix = 12\nquantite = 3\ntotal = \nprint(total)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "36"
     }
    ],
    "indices": [
     "total = prix * quantite"
    ],
    "exige": [
     {
      "motif": "prix\\s*\\*\\s*quantite|quantite\\s*\\*\\s*prix",
      "message": "Utilise les variables prix et quantite."
     }
    ],
    "id": "p3e3"
   },
   {
    "titre": "Texte et variable",
    "enonce": "Complète le print pour afficher :<pre class=\"sortie\">J'ai 15 ans</pre>en utilisant la variable <code>age</code>.",
    "depart": "age = 15\nprint(\"J'ai\", )\n",
    "tests": [
     {
      "entree": "",
      "attendu": "J'ai 15 ans"
     }
    ],
    "indices": [
     "Sépare les morceaux par des virgules : le texte, puis age, puis \"ans\"."
    ],
    "exige": [
     {
      "motif": "print\\(.*\\bage\\b",
      "message": "Utilise la variable age dans le print."
     }
    ],
    "id": "p3e4"
   },
   {
    "titre": "Ajouter des points",
    "enonce": "Ajoute une ligne à la place du commentaire pour donner <strong>5 points de plus</strong>. Le programme doit afficher <code>15</code>.",
    "depart": "points = 10\n# ajoute 5 points ici\nprint(points)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "15"
     }
    ],
    "indices": [
     "points = points + 5"
    ],
    "exige": [
     {
      "motif": "points\\s*=\\s*points\\s*\\+\\s*5|points\\s*\\+=\\s*5",
      "message": "Change la variable points (ne remplace pas 10 par 15)."
     }
    ],
    "id": "p3e5"
   },
   {
    "titre": "À toi : le prix avec la TVA",
    "enonce": "Crée une variable <code>prix_ht</code> qui vaut 50, puis une variable <code>prix_ttc</code> égale à <code>prix_ht * 1.2</code>, et affiche <code>prix_ttc</code>.",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "60.0"
     }
    ],
    "indices": [
     "Trois lignes : prix_ht = 50, puis le calcul, puis le print.",
     "En Python, la virgule des nombres s'écrit avec un point : 1.2"
    ],
    "exige": [
     {
      "motif": "prix_ht\\s*=",
      "message": "Crée la variable prix_ht."
     },
     {
      "motif": "prix_ttc\\s*=",
      "message": "Crée la variable prix_ttc."
     }
    ],
    "id": "p3e6"
   }
  ]
 },
 {
  "id": "p4",
  "titre": "Demander à l'utilisateur",
  "notion": "input",
  "rappel": "",
  "cours": "<p><code>prenom = input(\"Ton prénom ? \")</code> pose une question et range la réponse dans <code>prenom</code>. Une réponse est toujours du <strong>texte</strong> : pour un nombre, on écrit <code>int(input(\"…\"))</code>.</p><p>Ici, ce que l'utilisateur tape s'écrit dans la case <strong>Entrée clavier</strong>, sous le programme (une réponse par ligne).</p>",
  "exercices": [
   {
    "titre": "Poser une question",
    "enonce": "Écris ton prénom dans la case <strong>Entrée clavier</strong>. Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "prenom = input(\"Ton prénom ? \")\nprint(\"Bonjour\", prenom)\n",
    "tests": [
     {
      "entree": "Lina",
      "attendu": "Bonjour Lina"
     },
     {
      "entree": "Adam",
      "attendu": "Bonjour Adam"
     }
    ],
    "indices": [
     "Rien à changer."
    ],
    "id": "p4e1"
   },
   {
    "titre": "Changer la réponse",
    "enonce": "Modifie le print pour afficher <code>Salut</code> au lieu de <code>Bonjour</code>, avec un point d'exclamation à la fin. Exemple avec Lina :<pre class=\"sortie\">Salut Lina !</pre>",
    "depart": "prenom = input(\"Ton prénom ? \")\nprint(\"Bonjour\", prenom)\n",
    "tests": [
     {
      "entree": "Lina",
      "attendu": "Salut Lina !"
     },
     {
      "entree": "Adam",
      "attendu": "Salut Adam !"
     }
    ],
    "indices": [
     "Ajoute \"!\" comme un troisième morceau, après une virgule."
    ],
    "id": "p4e2"
   },
   {
    "titre": "Réparer : un nombre",
    "enonce": "Ce programme plante quand on tape un âge. Répare-le pour qu'il affiche l'âge de l'année prochaine (15 → 16).",
    "depart": "age = input(\"Ton âge ? \")\nprint(age + 1)\n",
    "tests": [
     {
      "entree": "15",
      "attendu": "16"
     },
     {
      "entree": "12",
      "attendu": "13"
     }
    ],
    "indices": [
     "La réponse est du texte : on ne peut pas lui ajouter 1.",
     "Entoure input(...) avec int( ... )."
    ],
    "exige": [
     {
      "motif": "int\\s*\\(",
      "message": "Transforme la réponse en nombre avec int(...)."
     }
    ],
    "id": "p4e3"
   },
   {
    "titre": "Le double",
    "enonce": "Écris un programme qui demande un nombre et affiche son double (7 → 14).",
    "depart": "",
    "tests": [
     {
      "entree": "7",
      "attendu": "14"
     },
     {
      "entree": "10",
      "attendu": "20"
     }
    ],
    "indices": [
     "n = int(input(\"Un nombre ? \"))",
     "print(n * 2)"
    ],
    "exige": [
     {
      "motif": "input\\s*\\(",
      "message": "Utilise input pour demander le nombre."
     }
    ],
    "id": "p4e4"
   },
   {
    "titre": "Additionner deux nombres",
    "enonce": "Le programme demande deux nombres. Complète la dernière ligne pour afficher leur somme (3 et 4 → 7).",
    "depart": "a = int(input(\"Premier nombre ? \"))\nb = int(input(\"Deuxième nombre ? \"))\nprint()\n",
    "tests": [
     {
      "entree": "3\n4",
      "attendu": "7"
     },
     {
      "entree": "10\n5",
      "attendu": "15"
     }
    ],
    "indices": [
     "Entre les parenthèses du print : a + b"
    ],
    "id": "p4e5"
   },
   {
    "titre": "À toi : dans 10 ans",
    "enonce": "Écris un programme qui demande l'âge, puis affiche (exemple avec 15) :<pre class=\"sortie\">Dans 10 ans, tu auras 25 ans</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "15",
      "attendu": "Dans 10 ans, tu auras 25 ans"
     },
     {
      "entree": "12",
      "attendu": "Dans 10 ans, tu auras 22 ans"
     }
    ],
    "indices": [
     "Demande l'âge avec int(input(...)).",
     "print(\"Dans 10 ans, tu auras\", age + 10, \"ans\")"
    ],
    "id": "p4e6"
   },
   {
    "titre": "Plus dur : le prix total",
    "enonce": "Écris un programme qui demande le <strong>prix</strong> d'un article, puis la <strong>quantité</strong>, et affiche le total. Exemple avec 4 puis 3 :<pre class=\"sortie\">Total : 12 €</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "4\n3",
      "attendu": "Total : 12 €"
     },
     {
      "entree": "10\n5",
      "attendu": "Total : 50 €"
     }
    ],
    "indices": [
     "Deux input, chacun avec int(...).",
     "print(\"Total :\", prix * quantite, \"€\")"
    ],
    "id": "p4e7"
   },
   {
    "titre": "Plus dur : la moyenne",
    "enonce": "Écris un programme qui demande <strong>deux notes</strong> et affiche leur moyenne. Exemple avec 12 et 15 :<pre class=\"sortie\">Moyenne : 13.5</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "12\n15",
      "attendu": "Moyenne : 13.5"
     },
     {
      "entree": "10\n16",
      "attendu": "Moyenne : 13.0"
     }
    ],
    "indices": [
     "La moyenne, c'est (a + b) / 2 : attention aux parenthèses !",
     "Sans parenthèses, Python ne divise que b par 2."
    ],
    "exige": [
     {
      "motif": "\\(\\s*\\w+\\s*\\+\\s*\\w+\\s*\\)\\s*/\\s*2",
      "message": "Mets des parenthèses : (a + b) / 2."
     }
    ],
    "id": "p4e8"
   },
   {
    "titre": "Plus dur : l'âge en mois",
    "enonce": "Écris un programme qui demande l'âge et affiche l'âge en mois. Exemple avec 15 :<pre class=\"sortie\">Tu as environ 180 mois</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "15",
      "attendu": "Tu as environ 180 mois"
     },
     {
      "entree": "12",
      "attendu": "Tu as environ 144 mois"
     }
    ],
    "indices": [
     "Une année = 12 mois.",
     "print(\"Tu as environ\", age * 12, \"mois\")"
    ],
    "id": "p4e9"
   },
   {
    "titre": "Plus dur : prénom et âge",
    "enonce": "Écris un programme qui demande le <strong>prénom</strong>, puis l'<strong>âge</strong>, et affiche (exemple avec Lina et 15) :<pre class=\"sortie\">Lina aura 16 ans l'an prochain</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "Lina\n15",
      "attendu": "Lina aura 16 ans l'an prochain"
     },
     {
      "entree": "Adam\n14",
      "attendu": "Adam aura 15 ans l'an prochain"
     }
    ],
    "indices": [
     "Le prénom reste du texte : pas de int pour lui.",
     "L'âge, lui, a besoin de int(...) pour faire + 1."
    ],
    "id": "p4e10"
   }
  ]
 },
 {
  "id": "p5",
  "titre": "Si… sinon",
  "notion": "if / else",
  "rappel": "",
  "cours": "<p><code>if note &gt;= 10:</code> veut dire « si la note est supérieure ou égale à 10 ». La ligne se termine par <strong>deux-points</strong>, et ce qu'il faut faire est <strong>décalé</strong> (4 espaces ou la touche Tab). <code>else:</code> = sinon. Comparaisons : <code>&lt; &gt; &lt;= &gt;= ==</code> (<code>==</code> pour « égal »).</p>",
  "exercices": [
   {
    "titre": "Admis ou refusé",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "note = 12\nif note >= 10:\n    print(\"Admis\")\nelse:\n    print(\"Refusé\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Admis"
     }
    ],
    "indices": [
     "Rien à changer : 12 ≥ 10 est vrai."
    ],
    "id": "p5e1"
   },
   {
    "titre": "Changer la note",
    "enonce": "Modifie <strong>une seule ligne</strong> pour que le programme affiche <code>Refusé</code>.",
    "depart": "note = 12\nif note >= 10:\n    print(\"Admis\")\nelse:\n    print(\"Refusé\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Refusé"
     }
    ],
    "indices": [
     "Change la note pour qu'elle soit plus petite que 10."
    ],
    "id": "p5e2"
   },
   {
    "titre": "Compléter le test",
    "enonce": "Remplace <code>...</code> par le bon signe : on est majeur à partir de 18 ans (18 → Majeur, 17 → Mineur).",
    "depart": "age = int(input(\"Ton âge ? \"))\nif age ... 18:\n    print(\"Majeur\")\nelse:\n    print(\"Mineur\")\n",
    "tests": [
     {
      "entree": "18",
      "attendu": "Majeur"
     },
     {
      "entree": "17",
      "attendu": "Mineur"
     },
     {
      "entree": "30",
      "attendu": "Majeur"
     }
    ],
    "indices": [
     "À 18 ans on est majeur : il faut « plus grand OU égal ».",
     ">="
    ],
    "id": "p5e3"
   },
   {
    "titre": "Réparer : le décalage",
    "enonce": "Ce programme a une erreur. Répare-le.",
    "depart": "note = 15\nif note >= 10:\nprint(\"Admis\")\nelse:\nprint(\"Refusé\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Admis"
     }
    ],
    "indices": [
     "Les lignes sous if et sous else doivent être décalées vers la droite (touche Tab)."
    ],
    "id": "p5e4"
   },
   {
    "titre": "Réparer : les deux-points",
    "enonce": "Ce programme a une erreur. Répare-le.",
    "depart": "note = 7\nif note >= 10\n    print(\"Admis\")\nelse\n    print(\"Refusé\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Refusé"
     }
    ],
    "indices": [
     "Les lignes if et else se terminent par deux-points :"
    ],
    "id": "p5e5"
   },
   {
    "titre": "À toi : le chauffage",
    "enonce": "Écris un programme qui demande la température. S'il fait <strong>moins de 19</strong>, il affiche <code>Chauffage allumé</code>, sinon <code>Chauffage éteint</code>.",
    "depart": "",
    "tests": [
     {
      "entree": "15",
      "attendu": "Chauffage allumé"
     },
     {
      "entree": "19",
      "attendu": "Chauffage éteint"
     },
     {
      "entree": "25",
      "attendu": "Chauffage éteint"
     }
    ],
    "indices": [
     "Commence par t = int(input(\"Température ? \"))",
     "if t < 19:  puis else:"
    ],
    "exige": [
     {
      "motif": "\\bif\\b",
      "message": "Utilise if."
     },
     {
      "motif": "\\belse\\b",
      "message": "Utilise else."
     }
    ],
    "id": "p5e6"
   },
   {
    "titre": "Plus dur : le mot de passe",
    "enonce": "Écris un programme qui demande le mot de passe. Si c'est <code>snt2026</code>, il affiche <code>Accès autorisé</code>, sinon <code>Accès refusé</code>.",
    "depart": "",
    "tests": [
     {
      "entree": "snt2026",
      "attendu": "Accès autorisé"
     },
     {
      "entree": "1234",
      "attendu": "Accès refusé"
     },
     {
      "entree": "SNT2026",
      "attendu": "Accès refusé"
     }
    ],
    "indices": [
     "Le mot de passe est du texte : pas de int.",
     "Pour tester l'égalité, on écrit deux signes égal : ==",
     "if mdp == \"snt2026\":"
    ],
    "exige": [
     {
      "motif": "==",
      "message": "Teste l'égalité avec ==."
     }
    ],
    "id": "p5e7"
   },
   {
    "titre": "Plus dur : le plus grand",
    "enonce": "Écris un programme qui demande <strong>deux nombres</strong> et affiche le plus grand des deux (3 et 8 → 8).",
    "depart": "",
    "tests": [
     {
      "entree": "3\n8",
      "attendu": "8"
     },
     {
      "entree": "9\n2",
      "attendu": "9"
     },
     {
      "entree": "5\n5",
      "attendu": "5"
     }
    ],
    "indices": [
     "Si a est plus grand que b, on affiche a ; sinon on affiche b.",
     "if a > b:"
    ],
    "exige": [
     {
      "motif": "\\bif\\b",
      "message": "Utilise if."
     },
     {
      "motif": "\\belse\\b",
      "message": "Utilise else."
     }
    ],
    "id": "p5e8"
   },
   {
    "titre": "Plus dur : la réduction",
    "enonce": "Le magasin enlève <strong>10 €</strong> si le prix est d'au moins 50 €. Écris un programme qui demande le prix et affiche le prix à payer (60 → 50, 30 → 30).",
    "depart": "",
    "tests": [
     {
      "entree": "60",
      "attendu": "50"
     },
     {
      "entree": "30",
      "attendu": "30"
     },
     {
      "entree": "50",
      "attendu": "40"
     }
    ],
    "indices": [
     "Ici pas besoin de else : si le prix est petit, on ne change rien.",
     "Le print n'est PAS décalé : il s'exécute dans tous les cas."
    ],
    "exige": [
     {
      "motif": "\\bif\\b",
      "message": "Utilise if."
     }
    ],
    "id": "p5e9"
   },
   {
    "titre": "Plus dur : le cinéma",
    "enonce": "Écris un programme qui demande l'âge. Avant 12 ans, il affiche <code>Tarif enfant : 5 €</code>, sinon <code>Plein tarif : 9 €</code>.",
    "depart": "",
    "tests": [
     {
      "entree": "8",
      "attendu": "Tarif enfant : 5 €"
     },
     {
      "entree": "12",
      "attendu": "Plein tarif : 9 €"
     },
     {
      "entree": "30",
      "attendu": "Plein tarif : 9 €"
     }
    ],
    "indices": [
     "« Avant 12 ans » : age < 12. À 12 ans, c'est déjà le plein tarif."
    ],
    "exige": [
     {
      "motif": "\\bif\\b",
      "message": "Utilise if."
     },
     {
      "motif": "\\belse\\b",
      "message": "Utilise else."
     }
    ],
    "id": "p5e10"
   }
  ]
 },
 {
  "id": "p6",
  "titre": "Répéter",
  "notion": "boucle for",
  "rappel": "",
  "cours": "<p><code>for i in range(3):</code> répète 3 fois les lignes <strong>décalées</strong> en dessous. <code>i</code> compte les tours : 0, 1, 2. Pour compter de 1 à 5 : <code>range(1, 6)</code> (le dernier nombre n'est pas compris). Une ligne <strong>non décalée</strong> après la boucle ne s'exécute qu'une fois, à la fin.</p>",
  "exercices": [
   {
    "titre": "Trois fois",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>.",
    "depart": "for i in range(3):\n    print(\"Bonjour\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Bonjour\nBonjour\nBonjour"
     }
    ],
    "indices": [
     "Rien à changer : compte les lignes affichées."
    ],
    "id": "p6e1"
   },
   {
    "titre": "Cinq fois",
    "enonce": "Modifie le programme pour afficher <code>Bonjour</code> <strong>5 fois</strong>.",
    "depart": "for i in range(3):\n    print(\"Bonjour\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "Bonjour\nBonjour\nBonjour\nBonjour\nBonjour"
     }
    ],
    "indices": [
     "Le nombre dans range(...) donne le nombre de tours."
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Garde la boucle for."
     }
    ],
    "id": "p6e2"
   },
   {
    "titre": "Afficher le compteur",
    "enonce": "Clique sur <strong>Exécuter</strong>, regarde ce qui s'affiche, puis clique sur <strong>Vérifier</strong>. Regarde bien : par quel nombre commence <code>i</code> ?",
    "depart": "for i in range(4):\n    print(i)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "0\n1\n2\n3"
     }
    ],
    "indices": [
     "Rien à changer : i commence à 0."
    ],
    "id": "p6e3"
   },
   {
    "titre": "De 1 à 5",
    "enonce": "Ce programme affiche 0, 1, 2, 3, 4. Modifie le <code>range</code> pour qu'il affiche <strong>1, 2, 3, 4, 5</strong>.",
    "depart": "for i in range(5):\n    print(i)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "1\n2\n3\n4\n5"
     }
    ],
    "indices": [
     "range(début, fin) : la fin n'est pas comprise.",
     "range(1, 6)"
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Garde la boucle for."
     }
    ],
    "id": "p6e4"
   },
   {
    "titre": "La table de 3",
    "enonce": "Complète la ligne décalée pour afficher la table de 3 :<pre class=\"sortie\">3\n6\n9\n12\n15</pre>",
    "depart": "for i in range(1, 6):\n    print()\n",
    "tests": [
     {
      "entree": "",
      "attendu": "3\n6\n9\n12\n15"
     }
    ],
    "indices": [
     "À chaque tour, on affiche 3 fois i.",
     "print(3 * i)"
    ],
    "id": "p6e5"
   },
   {
    "titre": "Réparer : Fin une seule fois",
    "enonce": "Ce programme affiche <code>Fin</code> trois fois. Répare-le pour afficher 1, 2, 3 puis <strong>une seule fois</strong> <code>Fin</code>.",
    "depart": "for i in range(1, 4):\n    print(i)\n    print(\"Fin\")\n",
    "tests": [
     {
      "entree": "",
      "attendu": "1\n2\n3\nFin"
     }
    ],
    "indices": [
     "Une ligne décalée est répétée. Enlève le décalage de print(\"Fin\")."
    ],
    "id": "p6e6"
   },
   {
    "titre": "Plus dur : le compte à rebours",
    "enonce": "Avec une boucle <code>for</code>, affiche 5, 4, 3, 2, 1, puis <code>Décollage !</code><pre class=\"sortie\">5\n4\n3\n2\n1\nDécollage !</pre>",
    "depart": "for i in range(1, 6):\n    print(i)\n",
    "tests": [
     {
      "entree": "",
      "attendu": "5\n4\n3\n2\n1\nDécollage !"
     }
    ],
    "indices": [
     "Quand i vaut 1, il faut afficher 5 ; quand i vaut 2, il faut afficher 4… Quel calcul fait ça ?",
     "print(6 - i)",
     "Décollage ! n'est affiché qu'une fois : pas décalé."
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Utilise une boucle for."
     }
    ],
    "id": "p6e7"
   },
   {
    "titre": "Plus dur : les carrés",
    "enonce": "Avec une boucle <code>for</code>, affiche les carrés des nombres de 1 à 5 :<pre class=\"sortie\">1\n4\n9\n16\n25</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "",
      "attendu": "1\n4\n9\n16\n25"
     }
    ],
    "indices": [
     "i va de 1 à 5 : range(1, 6).",
     "Le carré de i, c'est i * i."
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Utilise une boucle for."
     }
    ],
    "id": "p6e8"
   },
   {
    "titre": "Plus dur : combien de bips ?",
    "enonce": "Écris un programme qui demande un nombre, puis affiche <code>Bip</code> autant de fois (3 → trois Bip).",
    "depart": "",
    "tests": [
     {
      "entree": "3",
      "attendu": "Bip\nBip\nBip"
     },
     {
      "entree": "1",
      "attendu": "Bip"
     }
    ],
    "indices": [
     "Le nombre tapé va dans range(...) : range(n).",
     "N'oublie pas int(...) autour de input."
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Utilise une boucle for."
     }
    ],
    "id": "p6e9"
   },
   {
    "titre": "Plus dur : la table choisie",
    "enonce": "Écris un programme qui demande un nombre et affiche sa table de multiplication de 1 à 10. Exemple avec 7 :<pre class=\"sortie\">7 x 1 = 7\n7 x 2 = 14\n…\n7 x 10 = 70</pre>",
    "depart": "",
    "tests": [
     {
      "entree": "7",
      "attendu": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
     },
     {
      "entree": "3",
      "attendu": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30"
     }
    ],
    "indices": [
     "i va de 1 à 10 : range(1, 11).",
     "print(n, \"x\", i, \"=\", n * i)"
    ],
    "exige": [
     {
      "motif": "\\bfor\\b",
      "message": "Utilise une boucle for."
     }
    ],
    "id": "p6e10"
   }
  ]
 }
];
