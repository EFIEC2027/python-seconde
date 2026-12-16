/* Vérification d'un exercice : comparaison des sorties, motifs exigés ou interdits,
 * et traduction des erreurs Python en messages compréhensibles. */
(function (global) {
  function normaliser(texte) {
    const lignes = String(texte).replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, ""));
    while (lignes.length && lignes[lignes.length - 1] === "") lignes.pop();
    return lignes.join("\n");
  }

  // Retire les commentaires (# ...) sans toucher aux # placés dans des chaînes.
  function sansCommentaires(code) {
    let res = "", guillemet = null, i = 0;
    while (i < code.length) {
      const c = code[i];
      if (guillemet) {
        res += c;
        if (c === "\\") { res += code[i + 1] || ""; i += 2; continue; }
        if (code.startsWith(guillemet, i)) { res += guillemet.slice(1); i += guillemet.length; guillemet = null; continue; }
        if (c === "\n" && guillemet.length === 1) guillemet = null;
        i++;
      } else if (c === "#") {
        while (i < code.length && code[i] !== "\n") i++;
      } else if (c === '"' || c === "'") {
        guillemet = code.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
        res += guillemet; i += guillemet.length;
      } else { res += c; i++; }
    }
    return res;
  }

  function problemesDeCode(exo, code) {
    const propre = sansCommentaires(code);
    const pbs = [];
    (exo.exige || []).forEach(r => { if (!new RegExp(r.motif).test(propre)) pbs.push(r.message); });
    (exo.interdit || []).forEach(r => { if (new RegExp(r.motif).test(propre)) pbs.push(r.message); });
    return pbs;
  }

  function messageErreur(err) {
    if (!err) return null;
    const ligne = err.ligne ? ` (ligne ${err.ligne})` : "";
    const m = err.message || "";
    let t;
    switch (err.type) {
      case "Expire":
        t = "Ton programme ne s'arrête pas. Vérifie ta boucle while : la condition finit-elle par devenir fausse ?"; break;
      case "SortieTropLongue":
        t = "Ton programme affiche beaucoup trop de lignes. Une boucle tourne-t-elle sans fin ?"; break;
      case "IndentationError":
      case "TabError":
        if (/expected an indented block/.test(m)) t = "Après une ligne qui finit par « : », la ligne suivante doit être décalée de 4 espaces";
        else if (/unexpected indent/.test(m)) t = "Cette ligne est décalée alors qu'elle ne devrait pas l'être";
        else t = "Les décalages (indentation) ne sont pas alignés";
        t += ligne + "."; break;
      case "SyntaxError":
        if (/expected ':'/.test(m)) t = `Il manque les deux-points « : » en fin de ligne${ligne}.`;
        else if (/unterminated string|EOL while scanning/.test(m)) t = `Un texte n'est pas fermé : il manque un guillemet${ligne}.`;
        else if (/was never closed/.test(m)) t = `Une parenthèse ouverte n'est jamais fermée${ligne}.`;
        else if (/unmatched/.test(m)) t = `Il y a une parenthèse fermante en trop${ligne}.`;
        else if (/Maybe you meant '=='/.test(m)) t = `Pour comparer deux valeurs, écris == (deux signes égal)${ligne}.`;
        else if (/Perhaps you forgot a comma/.test(m)) t = `Il manque une virgule entre deux éléments${ligne}.`;
        else t = `Erreur d'écriture${ligne} : vérifie les parenthèses, les guillemets et les deux-points.`;
        break;
      case "NameError": {
        const nom = (m.match(/name '(.+?)' is not defined/) || [])[1];
        if (nom && /^[A-Z]/.test(nom) && ["print", "input", "int", "range", "for", "if", "while", "def", "return"].includes(nom.toLowerCase()))
          t = `« ${nom} » s'écrit en minuscules : ${nom.toLowerCase()}${ligne}.`;
        else t = `« ${nom || "?"} » n'existe pas${ligne}. Faute de frappe, guillemets oubliés, ou variable utilisée avant d'être créée ?`;
        break;
      }
      case "TypeError":
        if (/str.*int|int.*str|concatenate|not supported between instances of 'str'/.test(m))
          t = `Tu mélanges du texte et un nombre${ligne}. As-tu converti input() avec int() ou float() ?`;
        else if (/takes \d+ positional argument|missing \d+ required/.test(m))
          t = `La fonction n'est pas appelée avec le bon nombre de valeurs${ligne}.`;
        else if (/not callable/.test(m)) t = `Tu utilises comme une fonction quelque chose qui n'en est pas une${ligne}.`;
        else t = `Opération impossible entre ces types de valeurs${ligne}.`;
        break;
      case "ValueError": {
        const v = (m.match(/invalid literal for int\(\) with base 10: '(.*)'/) || [])[1];
        if (v !== undefined) t = v.includes(".") ? `int() ne peut pas convertir « ${v} » : pour un nombre à virgule, utilise float()${ligne}.` : `int() ne peut pas convertir « ${v} » en nombre${ligne}.`;
        else t = `Valeur impossible à convertir${ligne}.`;
        break;
      }
      case "ZeroDivisionError": t = `Division par zéro${ligne}.`; break;
      case "EOFError": t = "Ton programme demande plus de valeurs au clavier (input) que prévu. Dans « Entrée clavier », mets une valeur par ligne."; break;
      case "RecursionError": t = "Ta fonction s'appelle elle-même sans fin."; break;
      default: t = `${err.type}${ligne}.`;
    }
    return { texte: t, brut: err.type === "Expire" || err.type === "SortieTropLongue" ? "" : `${err.type}: ${m}` };
  }

  // Comparaison tolérante : seules des différences d'espaces (en trop, en moins autour de « : », au début ou à la fin) sont acceptées.
  function souple(texte) { return String(texte).split("\n").map(l => l.replace(/[ \t]*:[ \t]*/g, " : ").replace(/[ \t]+/g, " ").trim()).join("\n"); }
  function memeSortie(obtenu, attendu) { return obtenu === attendu || souple(obtenu) === souple(attendu); }
  // « Presque juste » : mêmes nombres dans le même ordre (calcul juste, texte différent), ou même texte aux majuscules/accents/ponctuation près.
  function nombres(t) { return (String(t).match(/-?\d+(?:[.,]\d+)?/g) || []).map(x => x.replace(",", ".")).map(Number); }
  function squelette(t) { return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); }
  function proche(obtenu, attendu) {
    if (!String(obtenu).trim()) return false;
    const na = nombres(attendu), no = nombres(obtenu);
    if (na.length) return na.length === no.length && na.every((x, i) => Math.abs(x - no[i]) < 1e-9);
    return squelette(obtenu) === squelette(attendu);
  }
  function derniereLigne(t) { const l = String(t).replace(/\r/g, "").split("\n").map(x => x.trimEnd()).filter(x => x !== ""); return l.length ? l[l.length - 1] : ""; }

  /* Note d'un programme (évaluations).
     - test réussi = 1 ; test « presque » (bon calcul, texte différent) = 1/2 ; points × (score / nombre de tests), divisés par 2 si une consigne n'est pas respectée ;
     - démarche (questions sur 2 points ou plus, programme pas entièrement juste) : jusqu'à 40 % des points selon la part des consignes respectées
       (if, input, variables…), × 0,75 si le programme plante ; on garde le meilleur des deux ;
     - pas la note maximale si tous les tests ne passent pas ; arrondi au demi-point. */
  async function noterCode(q, code, lancer) {
    const regles = problemesDeCode(q, code);
    let ok = 0, presque = 0, erreur = "", plante = false;
    const essais = [];
    for (const t of q.tests || []) {
      const r = await lancer({ code, entree: t.entree || "", ajout: t.ajout || "", echo: false });
      const obtenu = t.ajout ? derniereLigne(r.sortie) : normaliser(r.sortie);
      const attendu = t.ajout ? derniereLigne(t.attendu) : normaliser(t.attendu);
      let statut = "rate";
      if (!r.erreur && memeSortie(obtenu, attendu)) { ok++; statut = obtenu === attendu ? "ok" : "ok-espaces"; }
      else if (!r.erreur && proche(obtenu, attendu)) { presque++; statut = "presque"; }
      else if (r.erreur && !erreur) erreur = r.erreur.type;
      essais.push({ entree: t.entree || "", attendu, obtenu, statut, erreur: r.erreur ? (messageErreur(r.erreur) || r.erreur.type) : "" });
      if (r.erreur && (r.erreur.type === "Expire" || /SyntaxError|IndentationError|TabError/.test(r.erreur.type))) { plante = true; break; }
    }
    const n = (q.tests || []).length || 1, P = q.points;
    let pt = P * (ok + presque / 2) / n;
    if (regles.length) pt = pt / 2;
    let pd = 0, demarcheInfo = null;
    const vide = !String(code).trim() || String(code).trim() === String(q.depart || "").trim();
    if (P >= 2 && ok < n && !vide) {
      const ex = q.exige || [], propre = sansCommentaires(code);
      const elements = ex.map(r => ({ message: r.message, ok: new RegExp(r.motif).test(propre) }));
      const part = ex.length ? elements.filter(x => x.ok).length / ex.length : (erreur ? 0 : 0.5);
      const facteur = plante || erreur ? 0.75 : 1;
      pd = P * 0.4 * part * facteur;
      demarcheInfo = { elements, part, facteur, valeur: pd };
    }
    const brut = Math.max(pt, pd);
    let p = brut, plafond = false;
    if (ok < n && p > P - 0.5) { p = P - 0.5; plafond = true; }
    p = Math.max(0, Math.round(p * 2) / 2);
    const testsTxt = `${ok}/${n}` + (presque ? ` (+${presque} presque juste${presque > 1 ? "s" : ""})` : "");
    return { points: p, ok, presque, n, tests: testsTxt, regles, erreur, demarche: pd > pt && p > 0,
      trace: { essais, P, pointsTests: pt, regles, demarche: demarcheInfo, vide, brut, plafond, plante } };
  }
  global.VERIF = { normaliser, sansCommentaires, problemesDeCode, messageErreur, memeSortie, proche, noterCode };
})(typeof window !== "undefined" ? window : globalThis);
