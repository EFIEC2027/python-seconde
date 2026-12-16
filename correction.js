/* Correction détaillée d'une copie (évaluations Python) : utilisée par le tableau de bord (toutes les copies)
   et par la page élève correction.html (sa propre copie). Justifie chaque point et montre ancienne / nouvelle correction. */
(function (global) {
  "use strict";

  class Python {
    constructor() { this.attente = new Map(); this.n = 0; this.demarrer(); }
    demarrer() {
      this.pret = new Promise((ok, ko) => { this._ok = ok; this._ko = ko; });
      this.w = new Worker("worker.js?v=20261014c");
      this.w.onmessage = e => { const d = e.data; if (d.type === "pret") this._ok(); else if (d.type === "echec") this._ko(d.message);
        else if (d.type === "resultat") { const f = this.attente.get(d.id); if (f) { this.attente.delete(d.id); f(d); } } };
    }
    async lancer(params, delai = 3000) {
      await this.pret; const id = ++this.n;
      return new Promise(res => {
        const m = setTimeout(() => { this.attente.delete(id); this.w.terminate(); this.demarrer(); res({ sortie: "", erreur: { type: "Expire" } }); }, delai);
        this.attente.set(id, d => { clearTimeout(m); res(d); }); this.w.postMessage({ id, ...params });
      });
    }
    fermer() { try { this.w.terminate(); } catch {} }
  }

  async function dechiffrer(meta, cle) {
    const u = x => Uint8Array.from(atob(x), c => c.charCodeAt(0));
    const k = await crypto.subtle.importKey("raw", u(cle), "AES-GCM", false, ["decrypt"]);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: u(meta.iv) }, k, u(meta.donnees))));
  }

  const e = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const v2 = n => String(Math.round(n * 100) / 100).replace(".", ",");
  const norm = t => String(t || "").replace(/\r/g, "").split("\n").map(l => l.trim().replace(/\s+/g, " ")).filter(l => l !== "").join("\n").trim().toLowerCase();
  const squel = t => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const vis = t => e(t).replace(/ /g, '<span class="esp">·</span>');
  const entreeTxt = t => t ? t.split("\n").map(x => `« ${e(x)} »`).join(" puis ") : "rien";
  const ETAT = { ok: "✓ réussi", "ok-espaces": "✓ réussi (seuls les espaces diffèrent : accepté)", presque: "½ presque juste : bon résultat, mais pas le texte demandé", rate: "✗ raté" };

  function noteSur(meta, total, max) {
    const ech = meta.bareme || meta.surNote;
    return ech ? (max ? Math.round(total / max * ech * 4) / 4 : 0) : (max ? Math.round(total / max * 20 * 2) / 2 : 0);
  }
  function noteDuRendu(meta, r) {
    if (typeof r.note20 === "number") return r.note20;
    return noteSur(meta, r.total || 0, r.max || 0);
  }

  /* o = { meta, sujet, eleve:{prenom,nom,classe}, dernier (rendu le plus récent), premier (premier rendu), python, boutonImprimer? (html) }
     → { html, noteA, noteN, noteEnregistree } */
  async function construire(o) {
    const { meta, sujet, eleve, python } = o;
    const r = o.dernier, ancien = o.premier || r;
    const qs = sujet.questions || [];
    const details = r.details || [], ancDet = ancien.details || details;
    const echelle = meta.bareme || meta.surNote || 20;
    const nouv = [], items = [];
    const ordre = details.map((d, k) => ({ d, k })).sort((a, b) => (a.d.q || a.k + 1) - (b.d.q || b.k + 1));
    for (const { d, k } of ordre) {
      const num = d.q || k + 1, q = qs[num - 1] || {}, v = (q.variantes || [])[Math.max(0, "ABCDEFGH".indexOf(d.v || "A"))] || {};
      const repEl = r.reponses ? r.reponses[k] : undefined, aRep = repEl !== undefined && String(repEl).trim(), repTxt = aRep ? String(repEl) : "(pas de réponse)";
      const dA = ancDet[k] || d;
      let ptsNouv = d.points, just = "";
      if (v.type === "qcm") {
        const bonne = v.choix ? v.choix[v.bonne] : "";
        just = !aRep ? `<p>Tu n'as pas répondu : <b>0 point</b>.</p>` : repEl === bonne ? `<p>Tu as choisi la bonne réponse : <b>${v2(d.max)} / ${v2(d.max)}</b>.</p>`
          : `<p>Tu as choisi « ${e(repEl)} », mais la bonne réponse était « ${e(bonne)} ». Un QCM est juste ou faux : <b>0 point</b>.</p>`;
        nouv.push(d.points);
        items.push({ num, q, v, d, dA, ptsNouv, repTxt, bonne, just, titreRep: "Ta réponse", titreBon: "Bonne réponse" });
        continue;
      }
      if (v.type === "prediction") {
        const acc = [v.attendu, ...(v.accepte || [])], juste = aRep && acc.some(a => norm(a) === norm(repEl));
        if (!aRep) just = `<p>Tu n'as pas répondu : <b>0 point</b>.</p>`;
        else if (juste) just = `<p>Ta réponse correspond à ce qu'affiche Python : <b>${v2(d.max)} / ${v2(d.max)}</b>. (Les majuscules et les espaces en trop sont déjà acceptés.)</p>`;
        else {
          let pourquoi = "ce n'est pas ce que Python affiche";
          if (squel(repEl) === squel(v.attendu)) pourquoi = "il y a une différence de ponctuation ou de symbole (par exemple « : », « ! », une apostrophe ou un accent)";
          else {
            const nA = (String(v.attendu).match(/-?\d+/g) || []).join(" "), nR = (String(repEl).match(/-?\d+/g) || []).join(" ");
            if (nA && nA !== nR) pourquoi = `le résultat du calcul n'est pas le bon (${nR ? "tu as écrit " + e(nR) : "pas de nombre"} au lieu de ${e(nA)})`;
            else if (nA && nA === nR) pourquoi = "le nombre est bon, mais le texte autour n'est pas exactement celui que Python affiche";
          }
          just = `<p>Tu as écrit « ${e(repEl)} », Python affiche « ${e(v.attendu)} » : ${pourquoi}. Il fallait écrire exactement ce qui s'affiche : <b>0 point</b>.</p>`;
        }
        nouv.push(d.points);
        items.push({ num, q, v, d, dA, ptsNouv, repTxt, bonne: v.attendu, just, titreRep: "Ta réponse", titreBon: "Bonne réponse" });
        continue;
      }
      // Programme : on relance les tests et on détaille le calcul.
      const code = aRep ? String(repEl) : (v.depart || "");
      const res = await VERIF.noterCode({ ...v, points: d.max }, code, p => python.lancer(p));
      ptsNouv = Math.max(dA.points, res.points);
      const t = res.trace, P = d.max, n = (v.tests || []).length || 1;
      let h = `<table class="tests"><tr><th>Test</th><th>On tape</th><th>Il fallait afficher</th><th>Ton programme affiche</th><th>Résultat</th></tr>`;
      t.essais.forEach((s, i) => { h += `<tr class="${s.statut.startsWith("ok") ? "t-ok" : s.statut === "presque" ? "t-presque" : "t-rate"}"><td>${i + 1}</td><td>${entreeTxt(s.entree)}</td><td><code>${vis(s.attendu)}</code></td><td>${s.erreur ? "<i>le programme plante</i><br><small>" + e(s.erreur) + "</small>" : s.obtenu ? "<code>" + vis(s.obtenu) + "</code>" : "<i>rien</i>"}</td><td>${ETAT[s.statut]}</td></tr>`; });
      if (t.essais.length < (v.tests || []).length) h += `<tr class="t-rate"><td colspan="5">Les ${(v.tests || []).length - t.essais.length} autres tests n'ont pas pu être lancés : le programme plante dès le départ.</td></tr>`;
      h += `</table>`;
      const calc = [];
      if (t.vide) calc.push(aRep ? "Tu as laissé le programme de départ sans le modifier." : "Tu n'as rien écrit.");
      calc.push(`<b>Tests :</b> ${res.ok} réussi${res.ok > 1 ? "s" : ""}${res.presque ? ` + ${res.presque} presque juste${res.presque > 1 ? "s" : ""} (compté${res.presque > 1 ? "s" : ""} pour moitié)` : ""} sur ${n} → ${v2(P)} × ${v2(res.ok + res.presque / 2)} / ${n} = <b>${v2(P * (res.ok + res.presque / 2) / n)} pt</b>.`);
      if (t.regles.length) calc.push(`<b>Consigne non respectée :</b> ${e(t.regles.join(" "))} → points des tests divisés par 2 = <b>${v2(t.pointsTests)} pt</b>.`);
      if (t.demarche) {
        const el = t.demarche.elements;
        calc.push(`<b>Démarche</b> (programme pas encore entièrement juste) : ${el.length ? `tu as utilisé ${el.filter(z => z.ok).length} des ${el.length} éléments demandés : ${el.map(z => (z.ok ? "✓ " : "✗ ") + e(z.message.replace(/\.$/, ""))).join(" ; ")}` : "programme qui se lance sans erreur"} → ${v2(P)} × 40 % × ${v2(Math.round(t.demarche.part * 100) / 100)}${t.demarche.facteur < 1 ? " × 0,75 (le programme plante)" : ""} = <b>${v2(t.demarche.valeur)} pt</b>.`);
        calc.push(`On garde le meilleur des deux : <b>${v2(t.brut)} pt</b>.`);
      } else if (P >= 2 && res.ok < n && !t.vide) calc.push("Pas de points de démarche.");
      else if (P < 2 && res.ok < n) calc.push("Pas de points de démarche sur les petites questions (moins de 2 points).");
      if (t.plafond) calc.push(`Tous les tests ne passent pas : pas la note maximale, donc au plus ${v2(P - 0.5)} pt.`);
      calc.push(`Arrondi au demi-point : <b>${v2(res.points)} / ${v2(P)}</b>.`);
      if (dA.points > res.points) calc.push(`Ton ancienne note sur cette question (${v2(dA.points)}) était plus haute : on te la laisse.`);
      just = h + `<ol class="calc">${calc.map(c => `<li>${c}</li>`).join("")}</ol>`;
      nouv.push(ptsNouv);
      items.push({ num, q, v, d, dA, ptsNouv, repTxt, bonne: v.corrige || "", just, titreRep: "Ton programme", titreBon: "Une solution" });
    }
    const totalA = ancDet.reduce((a, z) => a + (z.points || 0), 0), maxA = ancDet.reduce((a, z) => a + (z.max || 0), 0);
    const totalN = nouv.reduce((a, z) => a + z, 0), maxN = details.reduce((a, z) => a + z.max, 0);
    const noteA = noteDuRendu(meta, ancien), noteN = Math.max(noteA, noteSur(meta, totalN, maxN));
    const blocs = items.map(it => {
      const change = it.ptsNouv !== it.dA.points;
      const etat = it.ptsNouv >= it.d.max ? "plein" : it.ptsNouv > 0 ? "partiel" : "zero";
      return `<section class="q ${etat}"><header><strong>Question ${it.num} · ${e(it.q.titre || "")}</strong><span class="v">version ${e(it.d.v || "A")}</span>
        <span class="pts">${change ? `<span class="avant">avant ${v2(it.dA.points)} → maintenant</span> ` : ""}${v2(it.ptsNouv)} / ${v2(it.d.max)}</span></header>
        <div class="enonce">${it.v.enonce || ""}</div>
        <div class="deux"><div><h4>${it.titreRep}</h4><pre class="eleve">${e(it.repTxt)}</pre></div><div><h4>${it.titreBon}</h4><pre class="bon">${e(it.bonne)}</pre></div></div>
        <div class="just"><h4>Pourquoi ces points</h4>${it.just}
        ${change ? `<p class="chg"><b>Ancienne correction :</b> ${v2(it.dA.points)} / ${v2(it.d.max)}${it.dA.tests ? " (tests réussis " + e(it.dA.tests) + ")" : ""}. <b>Nouvelle correction :</b> ${v2(it.ptsNouv)} / ${v2(it.d.max)}.</p>` : ""}</div>
        ${it.v.explication ? `<p class="expl"><b>À retenir :</b> ${it.v.explication}</p>` : ""}</section>`;
    }).join("");
    const changes = items.filter(it => it.ptsNouv !== it.dA.points).map(it => `Q${it.num} : ${v2(it.dA.points)} → ${v2(it.ptsNouv)}`);
    const html = `<article class="page"><div class="tete"><div><h1>${e(meta.titre)}</h1><h2>${e(eleve.prenom)} ${e(eleve.nom || "")} · ${e(eleve.classe || "")}</h2></div>
      <div class="note">${noteN !== noteA ? `<span class="anc">avant ${v2(noteA)}</span> → ` : ""}${v2(noteN)}<small> / ${echelle}</small></div></div>
      <div class="bilan"><p><b>Ancienne correction :</b> ${v2(totalA)} / ${v2(maxA)} points → <b>${v2(noteA)} / ${echelle}</b>.</p>
      <p><b>Nouvelle correction :</b> ${v2(totalN)} / ${v2(maxN)} points → <b>${v2(noteN)} / ${echelle}</b>${changes.length ? " (" + changes.join(" ; ") + ")" : " : rien ne change pour toi"}.</p>
      <p class="petit">Dans les tableaux des programmes, chaque espace est montré par un point « · ». La nouvelle correction accepte les espaces en trop ou en moins, compte pour moitié un résultat juste mais mal écrit, et donne des points de démarche sur les questions 12 à 15. Une note ne peut que monter. Chaque question ci-dessous explique exactement d'où viennent tes points.</p></div>
      ${o.boutonImprimer || ""}${blocs}</article>`;
    return { html, noteA, noteN, noteEnregistree: noteDuRendu(meta, r) };
  }

  const CSS = `
    .page { background: #fff; max-width: 860px; margin: 1rem auto; padding: 1.4rem 1.6rem; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,.08); color: #1d2b2a; font-family: system-ui, Arial, sans-serif; }
    .page .tete { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f5e57; padding-bottom: .5rem; }
    .page h1 { font-size: 1rem; margin: 0; color: #4a5f5d; font-weight: 600; } .page h2 { font-size: 1.35rem; margin: .2rem 0 0; }
    .page .note { font-size: 2rem; font-weight: 800; color: #0f5e57; white-space: nowrap; } .page .note small { font-size: 1rem; color: #4a5f5d; } .page .note .anc { color: #7d8e8c; font-size: 1.2rem; }
    .page .bilan { background: #f4f7f7; border-radius: 8px; padding: .5rem .8rem; margin: .7rem 0; font-size: .9rem; } .page .bilan p { margin: .25rem 0; } .page .petit { font-size: .8rem; color: #5b6e6c; }
    .page .q { border: 1px solid #d5e0df; border-left: 6px solid #c62828; border-radius: 8px; padding: .55rem .8rem; margin: .6rem 0; break-inside: avoid; }
    .page .q.plein { border-left-color: #2e7d32; } .page .q.partiel { border-left-color: #ef8f00; }
    .page .q header { display: flex; gap: .6rem; align-items: baseline; } .page .q header .v { color: #6b7c7a; font-size: .8rem; } .page .q header .pts { margin-left: auto; font-weight: 800; } .page .q header .avant { color: #7d8e8c; font-weight: 600; font-size: .85rem; }
    .page .enonce { font-size: .86rem; margin: .3rem 0; } .page pre { background: #f4f7f7; padding: .4rem .55rem; border-radius: 6px; white-space: pre-wrap; font-size: .82rem; margin: .2rem 0; }
    .page .deux { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; } .page h4 { margin: .35rem 0 .2rem; font-size: .78rem; color: #4a5f5d; text-transform: uppercase; letter-spacing: .04em; }
    .page pre.bon { background: #e8f5e9; } .page .just { font-size: .86rem; } .page .just p { margin: .2rem 0; } .page .expl { font-size: .84rem; margin: .35rem 0 0; color: #3d4f4d; }
    .page table.tests { border-collapse: collapse; width: 100%; font-size: .8rem; margin: .2rem 0; } .page .tests th, .page .tests td { border: 1px solid #d5e0df; padding: .2rem .35rem; text-align: left; vertical-align: top; }
    .page .tests th { background: #f4f7f7; } .page .t-ok td:last-child { color: #2e7d32; font-weight: 700; } .page .t-presque td:last-child { color: #b36b00; font-weight: 700; } .page .t-rate td:last-child { color: #c62828; font-weight: 700; }
    .page .tests code { white-space: pre; } .page .esp { color: #c2410c; font-weight: 700; } .page code { font-family: ui-monospace, Consolas, monospace; background: #f4f7f7; padding: 0 .2rem; border-radius: 3px; }
    .page ol.calc { margin: .3rem 0; padding-left: 1.2rem; } .page ol.calc li { margin: .15rem 0; } .page .chg { background: #fff8e1; padding: .25rem .5rem; border-radius: 6px; }
    @media (max-width: 640px) { .page .deux { grid-template-columns: 1fr; } .page { padding: 1rem; } }
    @media print { .no-print { display: none !important; } .page { box-shadow: none; margin: 0; max-width: none; padding: 0; page-break-after: always; } .page.cache { display: none; } }`;

  global.FicheCorrection = { Python, dechiffrer, construire, CSS, noteDuRendu };
})(window);
