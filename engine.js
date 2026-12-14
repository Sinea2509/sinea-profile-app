// ============================================================
// MOTEUR DE SCORING (porté du Python validé v2.2)
// ============================================================
const DIMS = ['E','A','C','N','O'];
const POIDS_DIM = {E:1.0, A:1.0, C:1.0, N:0.8, O:1.0};
const BONUS_SINEA_MAX = 18;
const POINTS_REF = 3.0;

const FAMILY_COLORS = {
  RELATION: '#F98272', ACTION: '#F5A623', STRUCTURE: '#3EADFF', VISION: '#5E59C7'
};

function scorerBigFive(repMini) {
  // Echelle 4 niveaux SANS milieu. Conversion 1->0, 2->33.33, 3->66.67, 4->100.
  // Items negatifs inverses (5 - reponse) avant conversion.
  // V2 : si des reponses de choix force (MINI_CF_*) sont presentes,
  // le score = 70% swipe + 30% choix force (triangulation anti-desirabilite).
  const scoring = SINEA_DATA.mini_scoring;
  const inverses = new Set(SINEA_DATA.mini_inverses);
  const conv = {1:0.0, 2:33.333, 3:66.667, 4:100.0};
  const lettreMap = {extraversion:'E', agreabilite:'A', conscience:'C', neuroticisme:'N', ouverture:'O'};

  // index choix force par dimension
  const cfParDim = {};
  (SINEA_DATA.mini_choix_force || []).forEach(q => { cfParDim[q.dimension] = q; });

  const scores = {};
  for (const [dimNom, info] of Object.entries(scoring)) {
    let vals = [];
    for (const itemId of info.items) {
      let r = repMini[itemId];
      if (r === undefined || r === null) continue;
      if (inverses.has(itemId)) r = 5 - r;
      vals.push(conv[r]);
    }
    const moySwipe = vals.length ? vals.reduce((a,b)=>a+b,0) / vals.length : null;

    // contribution du choix force si repondu
    let valCF = null;
    const qcf = cfParDim[dimNom];
    if (qcf && repMini[qcf.id] !== undefined && repMini[qcf.id] !== null) {
      const choix = repMini[qcf.id]; // 'a' ou 'b'
      const v = (choix === 'a') ? qcf.a.valeur : qcf.b.valeur; // 1-4
      valCF = conv[v];
    }

    let final;
    if (moySwipe !== null && valCF !== null) final = moySwipe * 0.7 + valCF * 0.3;
    else if (moySwipe !== null) final = moySwipe;
    else if (valCF !== null) final = valCF;
    else final = 50;
    scores[lettreMap[dimNom]] = Math.round(final * 10) / 10;
  }
  return scores;
}

function calculerAffinites(scoresBf) {
  const profils = SINEA_DATA.profils;
  const noms = Object.keys(profils);
  const maxDist = Math.sqrt(DIMS.reduce((s,d)=> s + Math.pow(POIDS_DIM[d]*100,2), 0));
  const aff = {};
  for (const nom of noms) {
    let sumSq = 0;
    for (const d of DIMS) {
      const diff = (profils[nom][d] - scoresBf[d]) * POIDS_DIM[d];
      sumSq += diff*diff;
    }
    const dist = Math.sqrt(sumSq);
    aff[nom] = Math.round((100 * (1 - dist/maxDist)) * 100) / 100;
  }
  return aff;
}

// id court -> nom complet
const ID_TO_NOM = {};
for (const [id, p] of Object.entries(SINEA_DATA.personnages)) ID_TO_NOM[id] = p.nom;

function calculerPointsSinea(repSinea) {
  const points = {};
  for (const nom of Object.values(ID_TO_NOM)) points[nom] = 0;

  // indexer toutes les questions
  const questions = {};
  for (const qs of Object.values(SINEA_DATA.sinea_famille)) for (const q of qs) questions[q.id]=q;
  for (const q of SINEA_DATA.sinea_hybride) questions[q.id]=q;
  for (const q of SINEA_DATA.sinea_transversales) questions[q.id]=q;
  if (SINEA_DATA.sinea_repartitions) { for (const qr of SINEA_DATA.sinea_repartitions) questions[qr.id]=qr; }
  else if (SINEA_DATA.sinea_repartition) { questions[SINEA_DATA.sinea_repartition.id]=SINEA_DATA.sinea_repartition; }

  for (const [qid, rep] of Object.entries(repSinea)) {
    const q = questions[qid];
    const fmt = q.format || 'qcm';
    if (fmt === 'qcm') {
      const opt = q.options[rep];
      for (const [pid, pts] of Object.entries(opt.ponderation)) points[ID_TO_NOM[pid]] += pts;
    } else if (fmt === 'curseur') {
      const pos = parseFloat(rep);
      const pmax = q.points_max || POINTS_REF;
      points[ID_TO_NOM[q.pole_gauche.perso]] += pmax * (1 - pos/100);
      points[ID_TO_NOM[q.pole_droit.perso]] += pmax * (pos/100);
    } else if (fmt === 'repartition') {
      const total = q.points_total || 10;
      for (const axe of q.axes) {
        const ptsFam = rep[axe.famille] || 0;
        if (ptsFam <= 0) continue;
        const ptsNorm = (ptsFam/total) * POINTS_REF;
        for (const pid of axe.repartit_sur) points[ID_TO_NOM[pid]] += ptsNorm / axe.repartit_sur.length;
      }
    }
  }
  return points;
}

function calculerResultat(scoresBf, affinites, pointsSinea) {
  const profils = SINEA_DATA.profils;
  const familles = SINEA_DATA.familles;
  const noms = Object.keys(profils);

  // ===== ÉQUITÉ STRUCTURELLE : normalisation par potentiel =====
  // Chaque archétype peut gagner un total différent de points via les questions
  // (accident de rédaction). On normalise pour que tous aient le même potentiel.
  const potentiels = calculerPotentielsSinea();
  const potMoyen = Object.values(potentiels).reduce((a,b)=>a+b,0) / noms.length;
  const ptsNorm = {};
  for (const nom of noms) {
    const p = potentiels[nom] || potMoyen;
    ptsNorm[nom] = pointsSinea[nom] * (potMoyen / p);
  }

  // ===== DOSAGE EXPLICITE 75/25 =====
  // 75% tempérament (affinité Big Five, validé scientifiquement et STABLE d'une passation
  //    à l'autre) : c'est le socle qui garantit la fidélité test-retest.
  // 25% questions Sinéa (signature propriétaire) : départage des archétypes déjà proches,
  //    sans pouvoir réorganiser tout le classement.
  // La composante Sinéa est normalisée DOUCEMENT (linéaire, bornée) par rapport à un
  // potentiel de référence fixe, et non plus par rapport au maximum observé élevé à une
  // puissance : cette ancienne formule amplifiait de petits écarts de réponses en grands
  // écarts de score, source d'instabilité du profil.
  const REF_SINEA = (typeof potMoyen === 'number' && potMoyen > 0) ? potMoyen : 3.0;
  const score = {};
  for (const nom of noms) {
    const compAffinite = affinites[nom];                                  // 0-100
    const compSinea = Math.max(0, Math.min(100, (ptsNorm[nom] / REF_SINEA) * 100)); // 0-100, linéaire borné
    score[nom] = 0.75 * compAffinite + 0.25 * compSinea;
  }

  const classement = [...noms].sort((a,b)=> score[b]-score[a]);
  const dominante = classement[0];
  const secondaires = [classement[1], classement[2]];

  // radar familles
  const radarBrut = {};
  for (const fam of ['RELATION','ACTION','STRUCTURE','VISION']) {
    const membres = noms.filter(n=> familles[n]===fam);
    radarBrut[fam] = membres.reduce((s,n)=> s+score[n],0)/membres.length;
  }
  // Échelle absolue : on cale sur la plage réelle des scores (0-100), pas sur un
  // min-max entre familles qui écraserait mécaniquement la plus faible à 0.
  // La famille la moins marquée garde ainsi un niveau lisible, jamais nul.
  const radarVals = Object.values(radarBrut);
  const vMin = Math.min(...radarVals), vMax = Math.max(...radarVals);
  const radar = {};
  for (const [f,v] of Object.entries(radarBrut)) {
    // étirement doux autour de la plage observée, borné entre 28 et 100 pour rester visible
    const norm = vMax > vMin ? (v - vMin) / (vMax - vMin) : 0.5;
    radar[f] = Math.round(28 + norm * 72);
  }

  // blend sur écarts (4e comme plancher)
  const top4 = classement.slice(0,4).map(c=>score[c]);
  const plancher = top4[3] || 0;
  const ecarts = [0,1,2].map(i=> Math.max(score[classement[i]]-plancher, 0.1));
  const totalEc = ecarts.reduce((a,b)=>a+b,0);
  // Trois arrondis independants donnent un total de 99, 100 ou 101. La methode
  // du plus fort reste distribue les unites restantes et garantit un total de 100.
  const bruts = [0,1,2].map(i=> ecarts[i]/totalEc*100);
  const parts = bruts.map(Math.floor);
  const reste = 100 - parts.reduce((a,b)=>a+b,0);
  const ordre = bruts.map((v,i)=>({i:i, frac:v-Math.floor(v)})).sort((a,b)=> b.frac-a.frac);
  for (let k=0; k<reste; k++) parts[ordre[k % 3].i]++;
  const blend = {};
  [0,1,2].forEach(i=> blend[classement[i]] = parts[i]);

  return {
    dominante: {nom: dominante, famille: familles[dominante], score: Math.round(score[dominante]*10)/10},
    secondaires: secondaires.map(s=>({nom:s, famille:familles[s], score: Math.round(score[s]*10)/10})),
    radarFamilles: radar,
    scoresBigFive: scoresBf,
    blend: blend,
    classement: classement.map(n=>({nom:n, score: Math.round(score[n]*10)/10, famille: familles[n]})),
    // points Sinéa bruts conservés : permettent un recalcul fidèle après affinage
    _ptsSinea: pointsSinea,
    // Écart relatif entre l'archétype 1 et 2 : sert à détecter un résultat serré
    // (deux profils au coude-à-coude) qui mérite une question de clarification.
    ecartDominant: Math.round((score[classement[0]] - score[classement[1]]) * 10) / 10
  };
}

// Potentiel total de points sinea par archétype (somme de toutes les options possibles).
// Calculé une fois et mis en cache.
let _potentielsCache = null;
function calculerPotentielsSinea() {
  if (_potentielsCache) return _potentielsCache;
  const pot = {};
  for (const nom of Object.values(ID_TO_NOM)) pot[nom] = 0;
  for (const qs of Object.values(SINEA_DATA.sinea_famille)) for (const q of qs) {
    q.options.forEach(o => { for (const [pid, pts] of Object.entries(o.ponderation || {})) { const nom = ID_TO_NOM[pid]; if (nom) pot[nom] += pts; } });
  }
  SINEA_DATA.sinea_hybride.forEach(q => {
    [q.pole_gauche, q.pole_droit].forEach(p => { const nom = ID_TO_NOM[p.perso]; if (nom) pot[nom] += (q.points_max || POINTS_REF); });
  });
  (SINEA_DATA.sinea_transversales || []).forEach(q => {
    q.options.forEach(o => { for (const [pid, pts] of Object.entries(o.ponderation || {})) { const nom = ID_TO_NOM[pid]; if (nom) pot[nom] += pts; } });
  });
  _potentielsCache = pot;
  return pot;
}

function scorer(repMini, repSinea, tempsReponses) {
  const scoresBf = scorerBigFive(repMini);
  const aff = calculerAffinites(scoresBf);
  const pts = calculerPointsSinea(repSinea);
  const res = calculerResultat(scoresBf, aff, pts);
  // Rebranchement de la fiabilité : le badge "Fiabilité de votre profil" en dépend.
  res.fiabilite = scorerFiabilite(repMini, tempsReponses || {});
  return res;
}

// Recalcule le profil après un ajustement manuel des scores Big Five (affinage).
// On repart des scores ajustés et on recalcule les affinités, en conservant les
// points Sinéa déjà obtenus (transmis dans l'ancien résultat via _ptsSinea).
function recalculerDepuisBigFive(scoresBf, ancienResultat) {
  try {
    const aff = calculerAffinites(scoresBf);
    const pts = (ancienResultat && ancienResultat._ptsSinea) || {};
    // si on n'a pas les points Sinéa d'origine, on recalcule au mieux via les affinités seules
    const profils = SINEA_DATA.profils;
    const ptsSafe = {};
    Object.keys(profils).forEach(function (n) { ptsSafe[n] = (pts && typeof pts[n] === 'number') ? pts[n] : 0; });
    return calculerResultat(scoresBf, aff, ptsSafe);
  } catch (e) { return null; }
}

// ---- Dimensions contextuelles (profil dominant par dimension) ----
function scorerContextuel(repCtx) {
  // repCtx = { CTX_STRESS_01: indexOption, ... }
  const data = SINEA_DATA.contextuelles;
  if (!data) return {};
  const parDim = {};
  const qById = {};
  data.questions.forEach(q => { qById[q.id] = q; });
  for (const [qid, repIdx] of Object.entries(repCtx)) {
    const q = qById[qid];
    if (!q) continue;
    const profil = q.options[repIdx]?.profil;
    if (!profil) continue;
    if (!parDim[q.dimension]) parDim[q.dimension] = {};
    parDim[q.dimension][profil] = (parDim[q.dimension][profil] || 0) + 1;
  }
  // profil dominant de chaque dimension
  const res = {};
  for (const [dim, compte] of Object.entries(parDim)) {
    res[dim] = Object.entries(compte).sort((a,b)=>b[1]-a[1])[0][0];
  }
  return res;
}

// ---- Nouvelles dimensions (énergie, collaboration, autorité, reconnaissance) ----
function scorerContextuelPlus(repCtxPlus) {
  const data = SINEA_DATA.contextuelles_plus;
  if (!data) return {};
  const parDim = {};
  const qById = {};
  data.questions.forEach(q => { qById[q.id] = q; });
  for (const [qid, repIdx] of Object.entries(repCtxPlus)) {
    const q = qById[qid];
    if (!q) continue;
    const profil = q.options[repIdx]?.profil;
    if (!profil) continue;
    if (!parDim[q.dimension]) parDim[q.dimension] = {};
    parDim[q.dimension][profil] = (parDim[q.dimension][profil] || 0) + 1;
  }
  const res = {};
  for (const [dim, compte] of Object.entries(parDim)) {
    res[dim] = Object.entries(compte).sort((a,b)=>b[1]-a[1])[0][0];
  }
  return res;
}

// ---- Fiabilité de la passation (v2, décembre 2026) ----
// Le calcul sépare deux mesures que la v1 mélangeait.
// 1. Le sérieux de la passation. Seuls des comportements de remplissage le font
//    baisser : lecture impossible tant les réponses vont vite, réponses identiques
//    ou collées à une extrémité, motif répétitif. C'est le seul chiffre appelé
//    fiabilité, celui que lisent les RH, les coachs et les recruteurs.
// 2. La nuance des réponses, trait par trait. Des questions d'un même trait qui
//    divergent décrivent une personne nuancée. En v1 ce signal pénalisait 17 des
//    19 répondants clients sans qu'aucun ne montre de comportement de remplissage.
//    Il ne pénalise plus rien : il déclenche l'affinage et sert la lecture.
// La dispersion ne pèse sur le sérieux que lorsqu'elle accompagne un comportement
// de remplissage. Un tirage au hasard disperse autour de 32, une personne nuancée
// entre 16 et 28 (banc de calibrage de décembre 2026).
// repMini : { MINI_01: 1-4, ..., MINI_CF_E: 'a'|'b', ... }
// tempsReponses : { questionId: millisecondes } (optionnel)
// reponses : toutes les réponses du parcours, où se lisent les cartes de contrôle (v145, optionnel)
const FIABILITE_VERSION = 2;

// Ordre de passage des questions, le même que entrelacerParDimension du contrôleur.
function ordrePassageMini(items) {
  const groupes = {};
  items.forEach(it => { (groupes[it.dimension] = groupes[it.dimension] || []).push(it); });
  const listes = Object.values(groupes).map(l => l.slice());
  const out = [];
  let reste = true;
  while (reste) {
    reste = false;
    for (const liste of listes) {
      if (liste.length) { out.push(liste.shift()); reste = true; }
    }
  }
  return out;
}

function niveauNuance(dispMoyenne) {
  return dispMoyenne > 19 ? 'très nuancée' : (dispMoyenne > 16 ? 'nuancée' : 'nette');
}

// Conclusion commune au calcul en direct et à la relecture des fiches enregistrées en v1.
function conclureFiabilite(signaux, nuance) {
  let penalites = signaux.reduce((s, x) => s + (x.penalite || 0), 0);
  // Plusieurs comportements forts à la fois signent un remplissage bâclé.
  if (signaux.filter(s => s.niveau === 'fort').length >= 2) penalites += 6;
  const score = Math.max(0, Math.min(100, Math.round(100 - penalites)));
  const statut = score >= 80 ? 'serieuse' : (score >= 50 ? 'a_verifier' : 'non_exploitable');
  const niveau = score >= 85 ? 'élevée' : (score >= 80 ? 'bonne' : (score >= 50 ? 'à vérifier' : 'insuffisante'));
  const releves = signaux.map(s => String(s.detail || '').toLowerCase()).filter(Boolean).join(', ');
  let message;
  if (statut === 'serieuse') {
    message = releves
      ? 'Passation sérieuse, avec un point d\'attention léger (' + releves + ').'
      : 'Passation sérieuse, au rythme de lecture normal et aux réponses variées.';
  } else if (statut === 'a_verifier') {
    message = 'Passation à vérifier (' + releves + '). Le portrait donne des tendances, à confirmer par un échange.';
  } else {
    message = 'Passation non exploitable (' + releves + '). Le portrait ne doit pas fonder une décision sans nouvelle passation.';
  }
  const nu = Object.assign({}, nuance || {});
  nu.affiner = !!nu.affiner && statut !== 'non_exploitable';
  return { version: FIABILITE_VERSION, score, statut, niveau, message, signaux, nuance: nu, traitTension: nu.traitTension || null };
}

function scorerFiabilite(repMini, tempsReponses, reponses) {
  const conv = {1:0.0, 2:33.333, 3:66.667, 4:100.0};
  const inverses = new Set(SINEA_DATA.mini_inverses);
  const signaux = [];

  // NUANCE (v145) : la tendance à répondre oui à tout se retire avant de mesurer la
  // dispersion. L'indice est équilibré : moyenne des questions directes et des
  // questions inversées, moins le milieu de l'échelle. Il ne touche jamais aux traits.
  const directes = [], inversees = [];
  SINEA_DATA.mini_items.forEach(it => {
    const r = repMini[it.id];
    if (typeof r === 'number') (inverses.has(it.id) ? inversees : directes).push(r);
  });
  const moyenneDe = l => l.reduce((a, b) => a + b, 0) / l.length;
  const acquiescement = (directes.length && inversees.length) ? (moyenneDe(directes) + moyenneDe(inversees)) / 2 - 2.5 : 0;

  // valeurs converties par trait (swipe seulement), acquiescement retiré
  const parTrait = {};
  SINEA_DATA.mini_items.forEach(it => {
    let r = repMini[it.id];
    if (typeof r !== 'number') return;
    r = Math.max(1, Math.min(4, r - acquiescement));
    if (inverses.has(it.id)) r = 5 - r;
    (parTrait[it.dimension] = parTrait[it.dimension] || []).push((r - 1) / 3 * 100);
  });

  // NUANCE : dispersion des réponses à l'intérieur de chaque trait.
  let dispMax = 0, traitIncoherent = null, sommeDisp = 0, nbTraits = 0;
  const dispParTrait = {};
  for (const [t, vals] of Object.entries(parTrait)) {
    if (vals.length < 2) continue;
    const moy = vals.reduce((a,b)=>a+b,0) / vals.length;
    const ecart = Math.sqrt(vals.reduce((s,v)=>s+Math.pow(v-moy,2),0) / vals.length);
    dispParTrait[t] = Math.round(ecart * 10) / 10;
    sommeDisp += ecart; nbTraits++;
    if (ecart > dispMax) { dispMax = ecart; traitIncoherent = t; }
  }
  const dispMoyenne = nbTraits ? sommeDisp / nbTraits : 0;

  // NUANCE : écarts entre l'auto-description et les choix tranchés.
  let nbDesaccords = 0;
  (SINEA_DATA.mini_choix_force || []).forEach(q => {
    const c = repMini[q.id];
    const vals = parTrait[q.dimension];
    if (!c || !vals || !vals.length) return;
    const moySwipe = vals.reduce((a,b)=>a+b,0) / vals.length;
    const v = (c === 'a') ? q.a.valeur : q.b.valeur;
    const valCF = conv[v];
    if (Math.abs(moySwipe - valCF) > 62) nbDesaccords++;
  });

  // SÉRIEUX : réponses identiques, peu variées ou collées à une extrémité.
  const valeursBrutes = SINEA_DATA.mini_items.map(it => repMini[it.id]).filter(v => v !== undefined && v !== null);
  if (valeursBrutes.length >= 8) {
    const uniques = new Set(valeursBrutes);
    if (uniques.size === 1) signaux.push({ type:'uniforme', niveau:'fort', penalite: 40, detail:'Toutes les réponses identiques' });
    else if (uniques.size === 2) signaux.push({ type:'faible_variance', niveau:'modéré', penalite: 18, detail:'Très peu de variété dans les réponses' });
    // Répondre systématiquement à une extrémité, y compris aux questions posées à
    // l'envers, est un signe fort de remplissage machinal.
    const nbMax = valeursBrutes.filter(v => v === 4).length;
    const nbMin = valeursBrutes.filter(v => v === 1).length;
    const partExtreme = Math.max(nbMax, nbMin) / valeursBrutes.length;
    if (partExtreme > 0.8) signaux.push({ type:'extreme', niveau:'fort', penalite: 35, detail:'Réponses massivement à une seule extrémité' });
    else if (partExtreme > 0.65) signaux.push({ type:'extreme', niveau:'modéré', penalite: 18, detail:'Beaucoup de réponses à la même extrémité' });
  }

  // SÉRIEUX : motif répétitif dans l'ordre de passage (1-4-2-3-1-4-2-3...).
  const sequence = ordrePassageMini(SINEA_DATA.mini_items).map(it => repMini[it.id]).filter(v => typeof v === 'number');
  if (sequence.length >= 12 && new Set(sequence).size >= 2) {
    for (let p = 1; p <= 4; p++) {
      let egaux = 0;
      for (let i = p; i < sequence.length; i++) if (sequence[i] === sequence[i - p]) egaux++;
      if (egaux / (sequence.length - p) >= 0.9) { signaux.push({ type:'motif', niveau:'fort', penalite: 35, detail:'Réponses en motif répétitif' }); break; }
    }
  }

  // SÉRIEUX : cartes de contrôle (v145). La consigne demande « Pas du tout », la réponse
  // que donne aussi un glissement de la carte vers la gauche : la personne qui glisse
  // au lieu de toucher réussit donc la consigne. Toute autre réponse compte comme une
  // consigne non suivie, règle d'usage pour ce type de carte, et c'est elle qui garde
  // au contrôle sa force contre un remplissage au hasard (trois chances sur quatre).
  // La carte répétée reprend une question du début avec d'autres mots.
  const ctrl = SINEA_DATA.mini_controles || {};
  const rc = reponses || {};
  const vConsigne = ctrl.consigne ? rc[ctrl.consigne.id] : undefined;
  if (typeof vConsigne === 'number' && vConsigne !== ctrl.consigne.attendu) {
    signaux.push({ type:'consigne', niveau:'fort', penalite: 30, detail:'Consigne de vérification non suivie' });
  }
  const vRepetee = ctrl.repetee ? rc[ctrl.repetee.id] : undefined;
  const vOrigine = ctrl.repetee ? repMini[ctrl.repetee.reprend] : undefined;
  if (typeof vRepetee === 'number' && typeof vOrigine === 'number') {
    const ecartRep = Math.abs(vRepetee - vOrigine);
    if (ecartRep >= 3) signaux.push({ type:'repetition', niveau:'fort', penalite: 25, detail:'Réponses opposées à la même question posée deux fois' });
    else if (ecartRep === 2) signaux.push({ type:'repetition', niveau:'modéré', penalite: 12, detail:'Réponses éloignées à la même question posée deux fois' });
  }

  // SÉRIEUX : vitesse de réponse (si mesurée). Lire un énoncé et répondre prend au
  // moins une seconde : en dessous de 900 ms la personne n'a pas lu.
  if (tempsReponses) {
    const temps = SINEA_DATA.mini_items.map(it => tempsReponses[it.id]).filter(t => typeof t === 'number');
    if (temps.length >= 8) {
      const tropRapide = temps.filter(t => t < 900).length / temps.length;
      const suspect = temps.filter(t => t < 1500).length / temps.length;
      if (tropRapide > 0.5) signaux.push({ type:'vitesse', niveau:'fort', penalite: 40, detail:'Réponses trop rapides pour avoir été lues' });
      else if (tropRapide > 0.3) signaux.push({ type:'vitesse', niveau:'fort', penalite: 22, detail:'Beaucoup de réponses trop rapides' });
      else if (suspect > 0.6) signaux.push({ type:'vitesse', niveau:'modéré', penalite: 12, detail:'Rythme de réponse très rapide' });
    }
  }

  // SÉRIEUX : une dispersion de tirage au hasard ne compte que lorsqu'elle
  // accompagne un comportement de remplissage déjà relevé. Les cartes de contrôle
  // portent leur propre preuve et ne la déclenchent pas : une consigne manquée par
  // une personne très nuancée reste une passation à vérifier, pas une passation perdue.
  const comportements = signaux.filter(s => s.type !== 'consigne' && s.type !== 'repetition');
  if (dispMoyenne > 24 && comportements.length) signaux.push({ type:'hasard', niveau:'fort', penalite: 20, detail:'Réponses aussi dispersées qu\'un tirage au hasard' });

  return conclureFiabilite(signaux, {
    niveau: niveauNuance(dispMoyenne),
    dispersion: Math.round(dispMoyenne * 10) / 10,
    parTrait: dispParTrait,
    traitTension: traitIncoherent,
    desaccords: nbDesaccords,
    acquiescement: Math.round(acquiescement * 100) / 100,
    affiner: dispMoyenne > 19 || nbDesaccords >= 4,
  });
}

// Relecture d'une fiabilité enregistrée en v1. Ses comportements de remplissage
// gardent leur poids, ses signaux de cohérence deviennent de la nuance. Les fiches
// ne sont pas réécrites : la relecture se fait à chaque affichage.
function normaliserFiabilite(f) {
  if (!f || typeof f !== 'object' || typeof f.score !== 'number') return f;
  if (f.version >= FIABILITE_VERSION) return f;
  const signaux = [];
  let hasardV1 = null, desaccordV1 = null;
  (Array.isArray(f.signaux) ? f.signaux : []).forEach(s => {
    if (!s) return;
    const d = String(s.detail || '');
    if (s.type === 'vitesse') signaux.push({ type:'vitesse', niveau: s.niveau, penalite: d.indexOf('pour avoir été lues') >= 0 ? 40 : (s.niveau === 'fort' ? 22 : 12), detail: d });
    else if (s.type === 'uniforme') signaux.push({ type:'uniforme', niveau:'fort', penalite: 40, detail: d });
    else if (s.type === 'faible_variance') signaux.push({ type:'faible_variance', niveau:'modéré', penalite: 18, detail: d });
    else if (s.type === 'extreme') signaux.push({ type:'extreme', niveau: s.niveau, penalite: s.niveau === 'fort' ? 35 : 18, detail: d });
    else if (s.type === 'hasard') hasardV1 = s;
    else if (s.type === 'desaccord') desaccordV1 = s;
  });
  // La v1 nommait « remplissage au hasard » une dispersion au-delà de 24.
  if (hasardV1 && String(hasardV1.detail || '').indexOf('remplissage au hasard') >= 0 && signaux.length) {
    signaux.push({ type:'hasard', niveau:'fort', penalite: 20, detail:'Réponses aussi dispersées qu\'un tirage au hasard' });
  }
  const out = conclureFiabilite(signaux, {
    niveau: hasardV1 ? (hasardV1.niveau === 'fort' ? 'très nuancée' : 'nuancée') : 'nette',
    dispersion: null,
    traitTension: f.traitTension || null,
    desaccords: desaccordV1 ? (desaccordV1.niveau === 'fort' ? 4 : 3) : 0,
    affiner: false,
    affine: !!f.affine,
  });
  out.relue = true;
  out.scoreV1 = f.score;
  return out;
}

// Affinage : les trois réponses de confirmation s'ajoutent aux cinq questions du
// trait, au lieu de pousser le score loin du milieu. Les questions d'affinage du
// neuroticisme décrivent le calme, elles comptent donc à l'envers.
function ajusterTraitAffinage(valeur, dimension, moyenne) {
  if (typeof valeur !== 'number' || typeof moyenne !== 'number') return valeur;
  const indice = dimension === 'neuroticisme' ? 100 - moyenne : moyenne;
  return Math.round(Math.max(0, Math.min(100, (valeur * 5 + indice * 3) / 8)));
}

// Empreinte du questionnaire : elle change dès qu'une question, un sens de lecture
// ou un choix forcé change, et voyage avec les réponses brutes.
function versionQuestionnaire() {
  const src = JSON.stringify([
    SINEA_DATA.mini_items.map(it => [it.id, it.dimension, it.texte]),
    SINEA_DATA.mini_inverses,
    (SINEA_DATA.mini_choix_force || []).map(q => q.id),
  ]);
  let h = 5381;
  for (let i = 0; i < src.length; i++) h = ((h * 33) ^ src.charCodeAt(i)) >>> 0;
  return 'q' + h.toString(16);
}

// ---- Percentiles réels (s'active quand SINEA_DATA.normes existe) ----
// Les normes seront calculées depuis l'export des passations réelles
// (étude psychométrique) et injectées dans sinea_data.js sous la forme
// { E: [p5, p10, ..., p95], A: [...], ... } : rangs de percentiles.
function percentileTrait(trait, score) {
  const normes = (typeof SINEA_DATA !== 'undefined' && SINEA_DATA.normes) || null;
  if (!normes || !Array.isArray(normes[trait]) || typeof score !== 'number') return null;
  const seuils = normes[trait]; // valeurs des percentiles 5,10,...,95
  let rang = 5;
  for (let i = 0; i < seuils.length; i++) { if (score >= seuils[i]) rang = 5 + (i + 1) * 5; }
  return Math.min(rang, 99);
}

// ---- Dimensions spé (management ou commercial) ----
// En cas d'égalité de votes entre deux positions, le tempérament Big Five de la
// personne départage (affinités documentées ci-dessous) : déterministe et informé,
// au lieu d'un départage par ordre d'itération. À défaut, l'ordre canonique tranche.
const AFFINITES_DEPARTAGE = {
  delegation: {
    controle: (bf) => bf.C - bf.O * 0.4,
    cadre: (bf) => bf.C * 0.8 + bf.A * 0.3,
    autonomie: (bf) => bf.O * 0.7 + bf.A * 0.5,
    lacher_prise: (bf) => bf.O * 0.5 + (100 - bf.N) * 0.5 - bf.C * 0.3,
  },
  feedback: {
    direct: (bf) => bf.E * 0.7 - bf.A * 0.5,
    factuel: (bf) => bf.C,
    enveloppe: (bf) => bf.A,
    questionnant: (bf) => bf.O * 0.6 + bf.A * 0.4,
  },
  exigence_bienveillance: {
    exigence: (bf) => bf.C * 0.7 - bf.A * 0.4,
    equilibre: (bf) => 100 - Math.abs(bf.A - bf.C),
    bienveillance: (bf) => bf.A * 0.8 - bf.C * 0.2,
  },
  closing: {
    pousseur: (bf) => bf.E * 0.7 - bf.A * 0.4,
    guide: (bf) => bf.C * 0.6 + bf.A * 0.3,
    patient: (bf) => bf.A * 0.6 + (100 - bf.N) * 0.3,
    facilitateur: (bf) => bf.C * 0.4 + bf.A * 0.3 + bf.O * 0.3,
  },
  objection: {
    frontal: (bf) => bf.E * 0.7 - bf.A * 0.4,
    recadrage: (bf) => bf.C * 0.6 + bf.O * 0.3,
    contournement: (bf) => bf.A * 0.4 + bf.O * 0.5,
    ecoute: (bf) => bf.A * 0.8,
  },
  chasseur_eleveur: {
    chasseur: (bf) => bf.E * 0.7 + (100 - bf.N) * 0.3,
    eleveur: (bf) => bf.A * 0.6 + bf.C * 0.4,
    mixte: (bf) => 100 - Math.abs(bf.E - bf.A) * 0.8,
  },
};
const ORDRE_CANONIQUE_DIMS = {
  delegation: ['controle','cadre','autonomie','lacher_prise'],
  feedback: ['direct','factuel','enveloppe','questionnant'],
  exigence_bienveillance: ['exigence','equilibre','bienveillance'],
  closing: ['pousseur','guide','patient','facilitateur'],
  objection: ['frontal','recadrage','contournement','ecoute'],
  chasseur_eleveur: ['chasseur','mixte','eleveur'],
};

function scorerSpeDims(repSpe, type, bigFive) {
  const bloc = type === 'manager' ? SINEA_DATA.spe_management : (type === 'commercial' ? SINEA_DATA.spe_commercial : null);
  if (!bloc) return {};
  const parDim = {};
  const qById = {};
  (bloc.dimensions.questions || []).forEach(q => { qById[q.id] = q; });
  for (const [qid, repIdx] of Object.entries(repSpe)) {
    const q = qById[qid];
    if (!q) continue;
    const profil = q.options[repIdx]?.profil;
    if (!profil) continue;
    if (!parDim[q.dimension]) parDim[q.dimension] = {};
    parDim[q.dimension][profil] = (parDim[q.dimension][profil] || 0) + 1;
  }
  const res = {};
  for (const [dim, compte] of Object.entries(parDim)) {
    const tri = Object.entries(compte).sort((a, b) => b[1] - a[1]);
    const max = tri[0][1];
    const exaequo = tri.filter(([, n]) => n === max).map(([p]) => p);
    if (exaequo.length === 1) { res[dim] = exaequo[0]; continue; }
    const aff = AFFINITES_DEPARTAGE[dim];
    if (bigFive && aff) {
      const bf = { E: +bigFive.E || 50, A: +bigFive.A || 50, C: +bigFive.C || 50, N: +bigFive.N || 50, O: +bigFive.O || 50 };
      res[dim] = exaequo
        .map((p) => [p, aff[p] ? aff[p](bf) : -Infinity])
        .sort((a, b) => b[1] - a[1])[0][0];
    } else {
      const ordre = ORDRE_CANONIQUE_DIMS[dim] || [];
      res[dim] = exaequo.slice().sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b))[0];
    }
  }
  return res;
}

// ---- Style spé dominant (Goleman ou Challenger) à partir des QCM spé ----
function scorerSpeStyle(repSpeQcm, type) {
  const bloc = type === 'manager' ? SINEA_DATA.spe_management?.goleman : (type === 'commercial' ? SINEA_DATA.spe_commercial?.challenger : null);
  if (!bloc) return null;
  const qById = {};
  (bloc.questions || []).forEach(q => { qById[q.id] = q; });
  const scores = {};
  const add = (st, pts) => { if (st) scores[st] = (scores[st] || 0) + pts; };
  for (const [qid, rep] of Object.entries(repSpeQcm)) {
    const q = qById[qid];
    if (!q) continue;
    const fmt = q.format || 'qcm';
    if (fmt === 'qcm') {
      const opt = (q.options || [])[rep];
      if (opt && opt.styles) for (const [st, pts] of Object.entries(opt.styles)) add(st, pts);
    } else if (fmt === 'curseur') {
      // position 0-100 : répartit points_max entre pôle gauche et droit
      const pos = parseFloat(rep);
      if (!isNaN(pos) && q.pole_gauche && q.pole_droit) {
        const pmax = q.points_max || 3;
        add(q.pole_gauche.style, pmax * (1 - pos / 100));
        add(q.pole_droit.style, pmax * (pos / 100));
      }
    } else if (fmt === 'repartition') {
      // rep = { styleOuIndex: points } ; on relie chaque axe à son style
      if (rep && typeof rep === 'object' && q.axes) {
        q.axes.forEach((axe, i) => {
          const pts = rep[axe.style] ?? rep[i] ?? 0;
          if (pts > 0) add(axe.style, pts);
        });
      }
    }
  }
  const classement = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return classement.length ? classement[0][0] : null;
}

// Retourne les scores détaillés par style (pour les visuels radar/jauges)
function scorerSpeStyleScores(repSpeQcm, type) {
  const bloc = type === 'manager' ? SINEA_DATA.spe_management?.goleman : (type === 'commercial' ? SINEA_DATA.spe_commercial?.challenger : null);
  if (!bloc) return {};
  const qById = {};
  (bloc.questions || []).forEach(q => { qById[q.id] = q; });
  const scores = {};
  const add = (st, pts) => { if (st) scores[st] = (scores[st] || 0) + pts; };
  for (const [qid, rep] of Object.entries(repSpeQcm)) {
    const q = qById[qid];
    if (!q) continue;
    const fmt = q.format || 'qcm';
    if (fmt === 'qcm') {
      const opt = (q.options || [])[rep];
      if (opt && opt.styles) for (const [st, pts] of Object.entries(opt.styles)) add(st, pts);
    } else if (fmt === 'curseur') {
      const pos = parseFloat(rep);
      if (!isNaN(pos) && q.pole_gauche && q.pole_droit) {
        const pmax = q.points_max || 3;
        add(q.pole_gauche.style, pmax * (1 - pos / 100));
        add(q.pole_droit.style, pmax * (pos / 100));
      }
    } else if (fmt === 'repartition') {
      if (rep && typeof rep === 'object' && q.axes) {
        q.axes.forEach((axe, i) => {
          const pts = rep[axe.style] ?? rep[i] ?? 0;
          if (pts > 0) add(axe.style, pts);
        });
      }
    }
  }
  return scores;
}

// ---- Naturel vs adapté (coût d'adaptation au travail) ----
function calculerProfilAdapte(repAdapte) {
  // Adapté : 2 questions par dimension (échelle 1-4 -> 0-100), moyennées.
  // Deux items au lieu d'un évitent les valeurs extrêmes aberrantes (0 ou 100 pile)
  // qui rendaient le profil adapté irréaliste et incohérent.
  const conv = {1:0.0, 2:33.333, 3:66.667, 4:100.0};
  const itemsParDim = {
    E: ['ADP_E','ADP_E2'], A: ['ADP_A','ADP_A2'], C: ['ADP_C','ADP_C2'],
    N: ['ADP_N','ADP_N2'], O: ['ADP_O','ADP_O2']
  };
  const adapte = {};
  for (const [lettre, qids] of Object.entries(itemsParDim)) {
    const vals = qids.map(q => repAdapte[q]).filter(v => v !== undefined).map(v => conv[v]);
    if (vals.length) {
      let m = vals.reduce((a,b)=>a+b,0) / vals.length;
      // Adoucissement : on rapproche très légèrement les valeurs extrêmes du centre
      // pour qu'une réponse maximale isolée ne produise pas un 0 ou 100 absolu irréaliste.
      // (compression douce de 6% vers 50 : 0->3, 100->97, le milieu reste intact)
      m = 50 + (m - 50) * 0.94;
      adapte[lettre] = Math.round(m * 10) / 10;
    }
  }
  return adapte;
}

function ecartsEtCout(naturel, adapte) {
  const ecarts = {};
  let sommeEcart = 0, n = 0;
  for (const d of ['E','A','C','N','O']) {
    if (adapte[d] !== undefined && naturel[d] !== undefined) {
      ecarts[d] = Math.round((adapte[d] - naturel[d]) * 10) / 10;
      sommeEcart += Math.abs(ecarts[d]); n++;
    }
  }
  const moyenne = n ? sommeEcart / n : 0;
  let cout = 'faible';
  if (moyenne >= 33) cout = 'élevé';
  else if (moyenne >= 18) cout = 'modéré';
  return { ecarts, cout, moyenneEcart: Math.round(moyenne * 10) / 10 };
}

function scorerNaturelAdapte(repMini, repAdapte) {
  // Naturel : scores Big Five issus du mini-IPIP (déjà sur 0-100)
  const naturel = scorerBigFive(repMini);
  const adapte = calculerProfilAdapte(repAdapte);
  const ec = ecartsEtCout(naturel, adapte);
  return { naturel, adapte, ecarts: ec.ecarts, cout: ec.cout, moyenneEcart: ec.moyenneEcart };
}

// Re-mesure de l'adaptation dans le temps : la nature est stable, l'adaptation évolue.
// On recalcule le profil adapté à partir de nouvelles réponses et on le compare
// au naturel de référence mesuré à l'origine.
function remesurerAdapte(repAdapte, naturelRef) {
  const adapte = calculerProfilAdapte(repAdapte);
  const ec = ecartsEtCout(naturelRef || {}, adapte);
  return { adapte, ecarts: ec.ecarts, cout: ec.cout, moyenneEcart: ec.moyenneEcart };
}

// Export
// ---- Épithète métier (facette unisexe ajoutée au nom selon le style dominant) ----
// Format "qui + verbe" : invariable en genre, aucune variante masculin/féminin à gérer.
const EPITHETES_MGMT = {
  visionnaire: 'qui inspire',
  coaching: 'qui fait grandir',
  affiliatif: 'qui rassemble',
  democratique: 'qui fédère',
  chef_de_file: 'qui tire vers le haut',
  directif: 'qui tranche'
};
const EPITHETES_COM = {
  challenger: 'qui challenge',
  relationnel: 'qui met en confiance',
  battant: 'qui conquiert',
  solitaire: 'qui avance en solo',
  resolveur: 'qui résout'
};
function epitheteMetier(speStyle, diagType) {
  if (!speStyle || !diagType || diagType === 'classic') return '';
  const table = diagType === 'manager' ? EPITHETES_MGMT : (diagType === 'commercial' ? EPITHETES_COM : null);
  return (table && table[speStyle]) ? table[speStyle] : '';
}


// ---- Tensions intérieures : configurations de traits qui tirent dans deux directions ----
// Détection déterministe sur les Big Five (0-100) et l'écart naturel/adapté.
// Retourne au plus 2 tensions {titre, axe}, consommées par le prompt back "tension".
function detecterTensions(bf, naturelAdapte) {
  if (!bf) return [];
  const t = [];
  const HAUT = 65, BAS = 40, SENS = 60;
  if (bf.C >= HAUT && bf.N >= SENS) t.push({ titre: "L'exigence qui ne se repose jamais", axe: "haute exigence et sensibilité émotionnelle" });
  if (bf.E >= HAUT && bf.N >= SENS) t.push({ titre: "L'élan sous tension", axe: "besoin de contact et intensité émotionnelle" });
  if (bf.E >= HAUT && bf.A <= BAS) t.push({ titre: "Le leader qui bouscule", axe: "affirmation directe et harmonie du groupe" });
  if (bf.A >= HAUT && bf.E <= BAS) t.push({ titre: "La bienveillance discrète", axe: "attention aux autres et réserve personnelle" });
  if (bf.O >= HAUT && bf.C >= HAUT) t.push({ titre: "L'imagination cadrée", axe: "exploration des idées et besoin de structure" });
  if (bf.O >= HAUT && bf.C <= BAS) t.push({ titre: "L'explorateur sans carte", axe: "idées foisonnantes et organisation du quotidien" });
  if (bf.C >= HAUT && bf.O <= BAS) t.push({ titre: "La fiabilité prudente face au neuf", axe: "rigueur éprouvée et ouverture au changement" });
  if (bf.A >= HAUT && bf.N >= SENS) t.push({ titre: "Le cœur exposé", axe: "empathie forte et protection de soi" });
  try {
    const ecarts = (naturelAdapte && naturelAdapte.ecarts) || {};
    let maxEcart = 0;
    Object.values(ecarts).forEach(function (v) {
      const n = Math.abs(typeof v === 'number' ? v : Number(v && v.ecart) || 0);
      if (n > maxEcart) maxEcart = n;
    });
    if (maxEcart >= 25) t.push({ titre: "Le rôle qui coûte", axe: "nature profonde et posture professionnelle" });
  } catch (e) {}
  return t.slice(0, 2);
}

// ---- Signaux saillants : les affirmations où la personne a répondu de façon extrême ----
// Donne à l'IA des comportements réellement déclarés, pour ancrer le portrait dans du vécu.
// Une seule par dimension pour la diversité du signal, trois au maximum.
function signauxSaillants(repMini) {
  if (!repMini) return [];
  const items = SINEA_DATA.mini_items || [];
  const ancres = SINEA_DATA.mini_ancres || {};
  const forts = [], faibles = [];
  const dims = new Set();
  for (const it of items) {
    const r = repMini[it.id];
    if (r !== 4 && r !== 1) continue;
    if (dims.has(it.dimension)) continue;
    const ligne = '"' + it.texte + '" (réponse : ' + (ancres[r] || r) + ')';
    if (r === 4) forts.push(ligne); else faibles.push(ligne);
    dims.add(it.dimension);
  }
  return forts.concat(faibles).slice(0, 3);
}

const Engine = { scorer, scorerBigFive, calculerAffinites, calculerPointsSinea, calculerResultat, recalculerDepuisBigFive, scorerContextuel, scorerContextuelPlus, scorerFiabilite, normaliserFiabilite, ajusterTraitAffinage, versionQuestionnaire, ordrePassageMini, scorerSpeDims, scorerSpeStyle, scorerSpeStyleScores, scorerNaturelAdapte, epitheteMetier, detecterTensions, signauxSaillants, remesurerAdapte, percentileTrait };

