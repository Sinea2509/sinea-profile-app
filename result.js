// ============================================================
// MODULE RESULT · Restitution premium COMPLÈTE
// 3 blocs + questions ouvertes + validation + 5 moments IA
// ============================================================
const Result = (() => {
  const FAM = { RELATION:'#F98272', ACTION:'#F5A623', STRUCTURE:'#3EADFF', VISION:'#5E59C7' };
  const BF_INFO = {
    E:['Extraversion','Réservé','Expansif'], A:['Agréabilité','Affirmé','Conciliant'],
    C:['Conscience','Spontané','Méthodique'], N:['Stabilité','Sensible','Imperturbable'],
    O:['Ouverture','Pragmatique','Inventif']
  };
  // Lecture en clair de chaque dimension selon la zone du score
  const BF_ZONES = {
    E: {
      low: "Vous puisez votre énergie dans le calme et les échanges choisis. Là où certains ont besoin de monde pour se recharger, vous vous ressourcez dans la concentration et les conversations qui comptent. En réunion, vous parlez peu mais juste, et vos collègues ont appris que vos prises de parole méritent qu'on les écoute. Cette profondeur est une force tranquille : vous pesez avant de dire, vous écoutez vraiment, et vous tenez la distance quand l'agitation retombe.",
      mid: "Vous naviguez avec aisance entre les deux rives. Certains jours, l'échange et le collectif vous portent ; d'autres, vous avez besoin de vous retirer pour réfléchir au calme, et vous savez basculer de l'un à l'autre sans y penser. Cette souplesse est précieuse : vous tenez votre place dans un grand groupe comme dans un tête-à-tête, et vous ressentez assez finement le moment où il faut prendre la parole ou la laisser.",
      high: "Le contact des autres vous met en mouvement. Vous pensez en parlant, vos idées se précisent à voix haute, et un open space animé vous stimule là où il épuiserait d'autres. On vous remarque vite dans un groupe : vous lancez les conversations, vous créez l'énergie, vous embarquez. Cette vitalité relationnelle est un moteur d'équipe, et elle gagne en profondeur quand vous laissez aussi de l'espace aux voix plus discrètes autour de vous."
    },
    A: {
      low: "Vous avez le courage du désaccord. Là où d'autres lissent pour préserver l'ambiance, vous posez ce que vous pensez, même quand cela dérange. En réunion, c'est souvent vous qui nommez le problème que tout le monde évite. Cette franchise est une ressource rare pour une équipe, car elle évite les non-dits qui pourrissent les projets. Elle gagne en impact quand vous y ajoutez la forme, car une vérité bien amenée s'entend mieux qu'une vérité lancée.",
      mid: "Vous tenez l'équilibre entre le franc-parler et le tact. Vous savez dire non quand il le faut et arrondir quand cela sert la relation, et vous sentez assez bien lequel des deux registres la situation appelle. Cet équilibre vous rend précieux dans les moments de tension : vous pouvez porter un désaccord sans casser le lien, défendre une position sans braquer. Vous êtes souvent celui vers qui on se tourne quand il faut dire les choses sans tout abîmer.",
      high: "Vous placez le lien et la coopération au cœur de votre façon d'être. Vous cherchez spontanément l'accord, vous prêtez attention à ce que vit l'autre, et une équipe où chacun se sent respecté compte plus pour vous qu'une victoire arrachée. Cette bienveillance crée la confiance autour de vous : on se confie, on ose, on revient vers vous. Elle devient une force complète quand vous vous autorisez aussi le désaccord franc, car protéger une relation passe parfois par une vérité dite avec soin."
    },
    C: {
      low: "Vous fonctionnez à l'élan, à l'intuition et à la souplesse. Les plans trop rigides vous pèsent, et vous donnez le meilleur quand vous pouvez ajuster en cours de route, saisir l'occasion, improviser avec talent. Cette spontanéité vous rend agile là où d'autres se figent : vous rebondissez vite, vous ne vous laissez pas enfermer par une procédure. Elle porte le plus de fruits quand vous vous appuyez sur quelques repères simples qui sécurisent l'essentiel sans brider votre liberté.",
      mid: "Vous dosez la structure selon l'enjeu. Quand le sujet est important, vous organisez, vous planifiez, vous suivez ; le reste du temps, vous gardez de la souplesse et vous ne vous encombrez pas de rigueur inutile. Ce discernement est une vraie qualité professionnelle : vous mettez de la méthode là où elle compte vraiment, sans transformer chaque tâche en protocole. Vos collègues savent qu'ils peuvent compter sur vous pour les sujets sérieux, sans vous sentir corsetés au quotidien.",
      high: "L'organisation, la fiabilité et le sens du fini sont votre signature. Vous menez les choses jusqu'au bout, vous tenez vos engagements, et on vous confie les dossiers sensibles parce qu'on sait qu'ils seront traités avec sérieux. Cette rigueur est un socle pour toute équipe : avec vous, les délais sont des promesses et les détails ne passent pas à la trappe. Elle s'épanouit pleinement quand vous vous accordez aussi le droit à l'imperfection sur ce qui n'est pas critique, pour garder de l'énergie sur l'essentiel."
    },
    N: {
      low: "Vous ressentez les choses avec intensité, et c'est une forme de lucidité. Vous percevez les tensions avant les autres, vous captez ce qui se joue sous la surface, et cette sensibilité fait de vous quelqu'un de profondément à l'écoute. C'est un radar précieux, pour vous comme pour votre entourage. Elle demande simplement d'être ménagée sous pression : connaître vos signaux, vous accorder des temps de récupération, et vous rappeler que cette finesse émotionnelle est un atout autant qu'une exigence.",
      mid: "Vous encaissez la plupart des secousses tout en restant connecté à ce que vous ressentez. Les imprévus vous touchent sans vous renverser, et vous gardez accès à vos émotions sans qu'elles prennent les commandes. Cet équilibre est un vrai confort de fonctionnement : vous traversez les moments tendus avec assez de stabilité pour tenir le cap, et assez de sensibilité pour rester humain et juste dans vos relations. Vous êtes souvent un point d'ancrage discret pour ceux qui vous entourent.",
      high: "Peu de choses parviennent à vous ébranler. Dans la tempête, vous gardez la tête froide, vous relativisez vite, et votre calme rassure tout le monde autour de vous. C'est une force immense dans les moments de crise ou de forte pression : pendant que d'autres s'affolent, vous tenez. Cette solidité émotionnelle est un cadeau pour une équipe. Elle devient encore plus puissante quand vous restez attentif aux signaux plus fragiles des autres, que votre propre calme pourrait vous faire sous-estimer."
    },
    O: {
      low: "Vous faites confiance à l'éprouvé et au concret. Ce qui marche vous intéresse davantage que ce qui brille, et vous vous méfiez à juste titre des idées séduisantes mais non testées. Cette solidité est un ancrage précieux : pendant que certains s'emballent pour la nouveauté, vous ramenez tout le monde au réel, à ce qui tient la route. Elle s'enrichit quand vous laissez de temps en temps une idée neuve vous surprendre, car certaines ruptures valent le détour une fois qu'on les a éprouvées.",
      mid: "Vous êtes curieux sans être dispersé. Le neuf vous attire quand il a du sens, mais vous gardez les pieds sur terre et vous ne courez pas après chaque idée brillante. Cet équilibre vous rend particulièrement utile dans les phases de changement : vous accueillez l'innovation sans naïveté, vous savez distinguer la vraie bonne idée de la mode passagère. Vous faites le pont entre ceux qui rêvent et ceux qui exécutent, et c'est une position rare et précieuse.",
      high: "Les idées, l'inédit et l'imaginaire vous attirent irrésistiblement. Vous voyez des possibilités là où d'autres voient des contraintes, vous reliez des choses qui semblaient sans rapport, et un problème nouveau vous stimule plus qu'il ne vous inquiète. Cette ouverture est un moteur d'innovation pour votre entourage : vous ouvrez des portes, vous proposez des chemins de traverse. Elle donne le meilleur quand vous la posez sur quelques fondations concrètes, pour transformer vos intuitions foisonnantes en réalisations qui durent."
    }
  };
  const POLE_TIPS = {
    'Réservé':"Énergie tournée vers l'intérieur : réflexion, calme, petits comités", 'Expansif':"Énergie tournée vers les autres : échange, spontanéité, dynamisme",
    'Affirmé':"Direct et franc : dit les choses, défend sa position", 'Conciliant':"Coopératif et chaleureux : cherche l'harmonie et l'accord",
    'Spontané':"Souple et réactif : avance à l'élan, s'adapte en chemin", 'Méthodique':"Organisé et fiable : planifie, suit, termine",
    'Sensible':"Ressent intensément : capte les signaux et les tensions", 'Imperturbable':"Stable émotionnellement : garde son calme sous pression",
    'Pragmatique':"Ancré dans le concret : privilégie ce qui a fait ses preuves", 'Inventif':"Attiré par le neuf : idées, imagination, exploration",
  };
  const validations = {};
  const openAnswers = {};
  const selectedActions = new Set();
  const actionLibelles = {};   // libellés des actions du plan, capturés au clic (pour le lien avec les défis SeedUp)
  let coutPortrait = null;     // coût mesuré de la génération, attaché par le back, persisté avec les interactions
  let RES = null;

  function dataSlug(nom){ return SINEA_DATA.slug(nom); }
  function img(nom){ const s=SINEA_DATA.image(nom); return s?`${s}.webp`:''; }

  // Visuel : matrice SWOT (forces, vigilances, leviers, frictions)
  function matriceSwot(res){
    const dc = contenu(res.dominante.nom) || {};
    const li = arr => (arr || []).map(x => `<li>${x}</li>`).join('');
    const forces = dc.forces || [];
    const vig = dc.vigilance || [];
    const leviers = dc.leviers || [];
    const compl = dc.complementarites || {};
    // frictions : à partir des frictions relationnelles
    const frictions = [];
    if (compl.pourquoi_friction) frictions.push(compl.pourquoi_friction);
    if (compl.friction && compl.friction.length) frictions.push(`Vigilance avec les profils comme ${compl.friction.join(', ')}.`);
    if (!forces.length && !vig.length) return '';
    return `
      <div class="swot-grid">
        <div class="swot-cell swot-f">
          <div class="swot-titre">Vos forces</div>
          <div class="swot-sous">ce qui vient de vous</div>
          <ul>${li(forces)}</ul>
        </div>
        <div class="swot-cell swot-v">
          <div class="swot-titre">Vos vigilances</div>
          <div class="swot-sous">ce qui vient de vous</div>
          <ul>${li(vig)}</ul>
        </div>
        <div class="swot-cell swot-l">
          <div class="swot-titre">Vos leviers</div>
          <div class="swot-sous">à activer</div>
          <ul>${li(leviers)}</ul>
        </div>
        <div class="swot-cell swot-r">
          <div class="swot-titre">Vos frictions</div>
          <div class="swot-sous">à anticiper</div>
          <ul>${li(frictions)}</ul>
        </div>
      </div>`;
  }

  // Voix de Néa en ouverture d'une grande section (prolonge le fil rouge dans la restitution)
  function neaSection(txt){
    if (!txt) return '';
    return '<div class="r-nea-intro"><span class="r-nea-intro-img"><img src="Nea_detoure_full.png.webp" alt="Néa" onerror="this.style.display=\'none\'"/></span><p class="r-nea-intro-txt">' + txt + '</p></div>';
  }

  // Visuel : naturel vs adapté (coût d'adaptation par dimension)
  function carteNaturelAdapte(res){
    const na = res.naturelAdapte;
    if (!na || !na.adapte || !Object.keys(na.adapte).length) return '';
    if (!na.naturel) return '';
    const lignes = ['E','A','C','N','O'].filter(d => na.adapte[d] !== undefined).map(d => {
      const [name, low, high] = BF_INFO[d];
      // pour N on inverse l'affichage (cohérent avec les jauges : N affiché en "stabilité")
      const nat = d === 'N' ? 100 - na.naturel[d] : na.naturel[d];
      const adp = d === 'N' ? 100 - na.adapte[d] : na.adapte[d];
      const ecart = Math.abs(adp - nat);
      const fort = ecart >= 25;
      return `
        <div class="na-row">
          <div class="na-top"><span class="na-name">${name}</span>${fort ? '<span class="na-flag">effort notable</span>' : ''}</div>
          <div class="na-track">
            <div class="na-link" style="left:${Math.min(nat,adp)}%;width:${ecart}%"></div>
            <div class="na-dot na-nat" style="left:${nat}%" title="Naturel"></div>
            <div class="na-dot na-adp" style="left:${adp}%" title="Au travail"></div>
          </div>
        </div>`;
    }).join('');
    const coutTxt = { 'faible':'faible', 'modéré':'modéré', 'élevé':'élevé' }[na.cout] || 'modéré';
    const coutExplik = {
      'faible': "Votre écart global est faible : vous êtes globalement vous-même au travail. C'est une situation confortable et durable, où votre poste vous laisse fonctionner selon votre nature, sans effort permanent à fournir.",
      'modéré': "Votre écart global est modéré : vous ajustez votre comportement sur certains points, sans vous travestir. C'est le signe d'une adaptation saine et maîtrisée, celle de quelqu'un qui sait moduler sa posture selon le contexte tout en restant fidèle à lui-même.",
      'élevé': "Votre écart global est élevé : vous fournissez au quotidien un effort d'adaptation réel et coûteux. Cet effort est précieux à connaître, car c'est souvent là que se loge une fatigue invisible. La question utile à se poser : cet ajustement vous nourrit-il, ou vous épuise-t-il à la longue ?"
    };
    return `
      <div class="na-card">
        <div class="na-intro">
          <p>Vous avez deux visages, et c'est parfaitement sain. <strong>Votre naturel</strong>, c'est qui vous êtes quand rien ne vous contraint, le week-end, en confiance, sans regard extérieur. <strong>Votre comportement au travail</strong>, c'est la version que vous activez en contexte professionnel, face aux attentes et aux enjeux.</p>
          <p>L'écart entre les deux exprime votre capacité d'adaptation. Un écart faible sur une dimension veut dire que vous restez vous-même sur ce terrain, et c'est reposant. Un écart marqué révèle un effort quotidien, utile à repérer, car c'est là que se cache votre dépense d'énergie la moins visible.</p>
        </div>
        <div class="na-legend">
          <span><span class="na-leg-dot na-nat"></span>Votre naturel</span>
          <span><span class="na-leg-dot na-adp"></span>Au travail</span>
        </div>
        ${lignes}
        <div class="na-cout">Coût d'adaptation global : <strong>${coutTxt}</strong></div>
        <p class="na-cout-explik">${coutExplik[na.cout] || coutExplik['modéré']}</p>
        ${pepite(FAITS_COUT[na.cout] || FAITS_COUT['modéré'], 'pepite-energie')}
      </div>`;
  }

  // Libellés des styles et dimensions spé
  const STYLE_LABELS = {
    visionnaire:'Visionnaire', chef_de_file:'Chef de file', democratique:'Démocratique',
    directif:'Directif', coaching:'Coaching', affiliatif:'Affiliatif',
    challenger:'Challenger', relationnel:'Relationnel', battant:'Battant', solitaire:'Indépendant', resolveur:'Résolveur'
  };
  // Essence courte de chaque style, pour l'encart de découverte en tête de bloc métier
  const STYLE_ESSENCE = {
    visionnaire:'Vous donnez une direction claire et vous embarquez par le sens.',
    coaching:'Vous faites grandir chacun et vous misez sur le potentiel.',
    affiliatif:'Vous créez le lien et vous soudez le collectif.',
    democratique:'Vous impliquez, vous écoutez, et vous décidez ensemble.',
    chef_de_file:'Vous montrez l\'exemple et vous tirez l\'équipe vers le haut.',
    directif:'Vous posez le cadre et vous décidez avec netteté.',
    challenger:'Vous bousculez les certitudes et vous faites réfléchir le client.',
    relationnel:'Vous bâtissez la confiance et vous cultivez la relation.',
    battant:'Vous avancez avec énergie et vous visez la conclusion.',
    solitaire:'Vous suivez votre instinct et vous menez la vente à votre main.',
    resolveur:'Vous démêlez les problèmes du client et vous sécurisez l\'accord.'
  };
  // Guide situationnel : le bon style au bon moment (cœur des modèles Goleman et Challenger)
  const STYLE_SITUATIONS = {
    manager: [
      { s:'Donner un cap, lancer un changement', st:'visionnaire' },
      { s:'Faire monter quelqu\'un en compétence', st:'coaching' },
      { s:'Souder l\'équipe, apaiser les tensions', st:'affiliatif' },
      { s:'Construire l\'adhésion sur une décision', st:'democratique' },
      { s:'Obtenir vite des résultats d\'une équipe autonome', st:'chef_de_file' },
      { s:'Gérer une crise, trancher dans l\'urgence', st:'directif' }
    ],
    commercial: [
      { s:'Ouvrir les yeux du client, créer le besoin', st:'challenger' },
      { s:'Installer une relation de confiance durable', st:'relationnel' },
      { s:'Pousser vers la décision, closer', st:'battant' },
      { s:'Mener une vente complexe à votre main', st:'solitaire' },
      { s:'Démêler un problème client épineux', st:'resolveur' }
    ]
  };
  const SPE_DIM_LABELS = {
    delegation:{ titre:'Votre délégation', profils:{ controle:'Contrôle', cadre:'Cadre clair', autonomie:'Autonomie', lacher_prise:'Lâcher-prise' } },
    feedback:{ titre:'Votre feedback', profils:{ direct:'Direct', factuel:'Factuel', enveloppe:'Enveloppé', questionnant:'Questionnant' } },
    exigence_bienveillance:{ titre:'Exigence et bienveillance', profils:{ exigence:'Exigeant', equilibre:'Équilibré', bienveillance:'Bienveillant' } },
    closing:{ titre:'Votre closing', profils:{ pousseur:'Pousseur', guide:'Guide', patient:'Patient', facilitateur:'Facilitateur' } },
    objection:{ titre:'Face à l\'objection', profils:{ frontal:'Frontal', recadrage:'Recadrage', contournement:'Contournement', ecoute:'Écoute' } },
    chasseur_eleveur:{ titre:'Chasseur ou éleveur', profils:{ chasseur:'Chasseur', mixte:'Mixte', eleveur:'Éleveur' } }
  };
  // Description courte de CHAQUE position : toujours affichée sous les pastilles,
  // et utilisée en repli quand l'analyse IA de la dimension est absente du contenu figé.
  const SPE_DIM_DESC = {
    delegation:{
      controle:"Vous gardez la main sur l'exécution et vérifiez les détails qui comptent. Cette présence rassure sur la qualité, et votre progression passe par des zones de confiance déléguées explicitement.",
      cadre:"Vous déléguez volontiers à l'intérieur d'un cadre clair : objectif, jalons, points de contrôle. Vos équipes savent où elles vont et ce qui leur appartient.",
      autonomie:"Vous confiez des missions entières et laissez vos collaborateurs choisir leur chemin. Cette confiance fait grandir, et elle gagne à s'accompagner de points de synchronisation réguliers.",
      lacher_prise:"Vous déléguez en profondeur, résultats compris, et intervenez à la demande. Ce lâcher-prise libère les profils matures et demande un cadre minimal pour sécuriser les plus juniors."
    },
    feedback:{
      direct:"Vous dites les choses vite et sans détour. Cette franchise fait gagner du temps à tout le monde, et elle porte d'autant mieux qu'elle s'ouvre sur une question.",
      factuel:"Vous appuyez vos retours sur des faits observables et des exemples datés. Cette objectivité rend votre feedback solide et facile à recevoir.",
      enveloppe:"Vous soignez la forme autant que le fond : le moment, le ton, l'angle. Vos retours préservent la relation et gagnent à rester précis sur l'attendu.",
      questionnant:"Vous faites émerger le constat par vos questions plutôt que de l'asséner. Cette approche responsabilise, et un message clair en conclusion ancre le changement."
    },
    exigence_bienveillance:{
      exigence:"Votre curseur penche vers l'exigence : la barre est haute et visible. Cela tire l'équipe vers le haut, et la reconnaissance explicite des efforts entretient l'élan.",
      equilibre:"Vous tenez les deux : un niveau d'attente élevé et une vraie attention aux personnes. Cet équilibre crée une sécurité exigeante où l'on ose et où l'on progresse.",
      bienveillance:"Votre curseur penche vers la bienveillance : la relation et la confiance d'abord. Ce climat fait parler vrai, et des attendus chiffrés protègent votre niveau d'exigence."
    },
    closing:{
      pousseur:"Vous créez l'élan final : vous posez la question qui engage et assumez la tension du moment. Redoutable sur les cycles courts, ce style gagne à laisser respirer les décideurs prudents.",
      guide:"Vous amenez la signature par étapes : chaque oui intermédiaire prépare le suivant. Le client se sent accompagné, et votre rythme sécurise les ventes engageantes.",
      patient:"Vous laissez la décision mûrir et concluez quand le client est prêt. Cette patience fidélise, et un jalon daté posé tôt protège vos cycles de l'enlisement.",
      facilitateur:"Vous levez les obstacles un à un jusqu'à rendre la décision évidente. Le client signe parce que tout est fluide : votre force tient dans la préparation du terrain."
    },
    objection:{
      frontal:"Vous prenez l'objection de face et y répondez pied à pied. Cette assurance rassure les profils directs, et une reformulation préalable montre que vous avez vraiment entendu.",
      recadrage:"Vous replacez l'objection dans le tableau d'ensemble : l'enjeu global relativise le point de friction. Vous transformez un blocage en arbitrage favorable.",
      contournement:"Vous évitez l'affrontement et revenez sur le sujet sous un autre angle, au bon moment. Cette souplesse préserve la relation et gagne à toujours traiter le fond.",
      ecoute:"Vous creusez l'objection avant d'y répondre : derrière la première phrase se cache souvent la vraie réserve. Cette écoute désamorce et nourrit votre proposition."
    },
    chasseur_eleveur:{
      chasseur:"Votre énergie va à la conquête : ouvrir des portes, créer des opportunités, signer de nouveaux comptes. Le neuf vous stimule, et un relais de suivi sécurise la durée.",
      mixte:"Vous alternez conquête et culture de votre portefeuille selon les périodes. Cette polyvalence vous rend précieux, et des plages dédiées à chaque mode protègent votre efficacité.",
      eleveur:"Votre force est dans la durée : développer vos comptes, approfondir la confiance, faire grandir le chiffre existant. La régularité de votre présence devient votre meilleur argument."
    }
  };
  // Tous les styles d'un référentiel (pour situer le dominant)
  const STYLES_PAR_TYPE = {
    manager:['visionnaire','chef_de_file','democratique','directif','coaching','affiliatif'],
    commercial:['challenger','relationnel','battant','solitaire','resolveur']
  };


  // Le plan de progression métier affiché, transmis ensuite aux défis SeedUp
  let planSpeCourant = null;

  // ---- Le pari sur soi : la personne se positionne d'instinct avant la révélation ----
  let parisSpe = {};
  let pariStyle = '';
  let _coulSpe = '#5E59C7';
  function chargerParis(diagType){
    try { parisSpe = JSON.parse(localStorage.getItem('sinea_paris_' + diagType) || '{}') || {}; }
    catch(e){ parisSpe = {}; }
    try { pariStyle = localStorage.getItem('sinea_pari_style_' + diagType) || ''; }
    catch(e){ pariStyle = ''; }
  }
  function parierStyle(st){
    pariStyle = st;
    try { localStorage.setItem('sinea_pari_style_' + ((RES && RES.diagType) || 'spe'), st); } catch(e){}
    const z = document.getElementById('spe-hero-zone');
    if (z && RES) {
      z.innerHTML = heroRevealLoading(RES);
      setTimeout(function(){
        const z2 = document.getElementById('spe-hero-zone');
        if (z2 && RES) {
          z2.innerHTML = heroStyle(RES, _coulSpe);
          const h = z2.querySelector('.spe-hero');
          if (h) h.classList.add('spe-hero-in');
        }
      }, 1200);
    }
    sauvegarderInteractions();
  }
  function parierDim(axe, valeur){
    parisSpe[axe] = valeur;
    try { localStorage.setItem('sinea_paris_' + ((RES && RES.diagType) || 'spe'), JSON.stringify(parisSpe)); } catch(e){}
    const zone = document.getElementById('dimc-zone');
    if (zone && RES) zone.innerHTML = carteDimensionsSpe(RES);
    sauvegarderInteractions();
  }

  function carteDimensionsSpe(res){
    const dims = res.speDims || {};
    if (!Object.keys(dims).length) return '';
    const ordre = res.diagType === 'manager'
      ? ['delegation','feedback','exigence_bienveillance']
      : ['closing','objection','chasseur_eleveur'];
    const blocs = ordre.filter(d => dims[d] && SPE_DIM_LABELS[d]).map(d => {
      const conf = SPE_DIM_LABELS[d];
      const choisi = dims[d];
      const pari = parisSpe[d];
      // État 1 · le pari : la personne se positionne d'instinct, la mesure reste cachée
      if (!pari){
        const boutons = Object.entries(conf.profils).map(([key, label]) =>
          `<button type="button" class="dimc-opt dimc-opt-btn" onclick="Result.parierDim('${d}','${key}')">${label}</button>`
        ).join('');
        return `<div class="dimc-row"><div class="dimc-titre">${conf.titre}</div><p class="dimc-question">D'instinct, vous vous voyez plutôt...</p><div class="dimc-opts">${boutons}</div><button type="button" class="dimc-skip" onclick="Result.parierDim('${d}','_skip')">Voir ma mesure directement</button></div>`;
      }
      // État 2 · la révélation : la mesure s'affiche, l'intuition reste visible si elle diverge
      const pastilles = Object.entries(conf.profils).map(([key, label]) => {
        const cls = key === choisi ? ' dimc-sel' : (key === pari ? ' dimc-pari' : '');
        return `<span class="dimc-opt${cls}">${label}</span>`;
      }).join('');
      let verdict = '';
      if (pari !== '_skip'){
        verdict = pari === choisi
          ? `<p class="dimc-verdict dimc-accord">Votre intuition rejoint la mesure : belle lucidité sur vous-même.</p>`
          : `<p class="dimc-verdict">Votre intuition disait ${conf.profils[pari] || ''}. La mesure vous situe ${conf.profils[choisi] || ''} : un écart précieux à explorer.</p>`;
      }
      const desc = (SPE_DIM_DESC[d] || {})[choisi] || '';
      return `<div class="dimc-row"><div class="dimc-titre">${conf.titre}</div><div class="dimc-opts">${pastilles}</div>${verdict}${desc ? `<p class="dimc-desc">${desc}</p>` : ''}</div>`;
    }).join('');
    return blocs ? `<div class="dimc-card">${blocs}</div>` : '';
  }

  // Visuel : carte des dimensions profondes (profil dominant mis en évidence parmi 4)
  const DIM_LABELS = {
    stress: { titre: 'Face au stress', profils: { accelerateur:'Accélérateur', methodique:'Méthodique', retrait:'En retrait', appui:'Cherche appui' } },
    motivation: { titre: 'Ce qui vous motive', profils: { accomplissement:'Accomplissement', reconnaissance:'Reconnaissance', sens:'Quête de sens', maitrise:'Maîtrise' } },
    risque: { titre: 'Face au risque', profils: { audacieux:'Audacieux', calcule:'Calculé', prudent:'Prudent', securitaire:'Sécuritaire' } },
    changement: { titre: 'Face au changement', profils: { moteur:'Moteur', adaptable:'Adaptable', pragmatique:'Pragmatique', ancre:'Ancré' } },
    conflit: { titre: 'Face au conflit', profils: { affrontement:'Direct', mediation:'Médiateur', compromis:'Compromis', evitement:'Évitant' } }
  };
  // Les 4 dimensions de pilotage (ancrées SDT / modèle SMART)
  const DIM_PLUS_LABELS = {
    energie: { titre: 'Énergie & rythme', modele: 'Modèle SMART', profils: { sprinteur:'Sprinteur', endurant:'Endurant', cyclique:'Cyclique', deepworker:'Deep-worker' } },
    collaboration: { titre: 'Collaboration', modele: 'Modèle SMART', profils: { autonome:'Autonome', cooperatif:'Coopératif', interdependant:'Interdépendant', federateur:'Fédérateur' } },
    autorite: { titre: 'Rapport au cadre', modele: 'Self-Determination Theory', profils: { cadre:'Besoin de cadre', sens:'Besoin de sens', liberte:'Besoin de liberté', contributeur:'Contributeur' } },
    reconnaissance: { titre: 'Reconnaissance', modele: 'Self-Determination Theory', profils: { resultats:'Résultats', effort:'Effort', relation:'Relation', autonomie:'Autonomie' } }
  };
  // Textes de repli (par règles) si l'IA est indisponible pour les dimensions de pilotage
  const DIM_PLUS_FALLBACK = {
    energie: { sprinteur:"Votre énergie fonctionne par pics. Vous donnez le meilleur sur des séquences courtes et intenses, puis vous avez besoin de relâcher pour recharger. Protégez de vrais temps de récupération après vos sprints.", endurant:"Votre énergie est régulière et fiable. Vous tenez un effort constant dans la durée, ce qui fait de vous un point d'appui sur les projets longs. Votre rythme est une force, pas un retard.", cyclique:"Votre énergie alterne phases intenses et phases de récupération. Bien gérée, cette alternance vous protège de l'épuisement tout en délivrant de forts moments. Expliquez ce fonctionnement à votre entourage.", deepworker:"Vous performez dans la concentration longue et ininterrompue. Le morcellement est votre principal ennemi. Protégez vos plages de concentration comme une ressource précieuse." },
    collaboration: { autonome:"Vous donnez le meilleur en pilotant votre périmètre de façon indépendante. La clarté de votre responsabilité est votre carburant. Maintenez des points de synchronisation pour rester connecté au collectif.", cooperatif:"Vous avancez mieux dans l'échange et le faire-ensemble. Cette ouverture est un liant pour l'équipe. Préservez aussi des temps de production individuelle.", interdependant:"Vous articulez naturellement votre travail avec celui des autres. Cette vision systémique fluidifie les projets transverses et évite les silos.", federateur:"Vous tirez votre énergie de l'animation du collectif. Ce rôle moteur est précieux pour la dynamique d'équipe. Laissez de la place aux autres pour contribuer." },
    autorite: { cadre:"Vous avancez mieux avec des règles et des attentes claires. Cette structure est un repère qui vous libère. Quand le cadre manque, demandez-le explicitement.", sens:"Vous adhérez quand la direction est justifiée et porteuse de sens. Comprendre le pourquoi transforme une consigne en engagement. Face à une décision imposée, demandez le sens plutôt que de vous résigner.", liberte:"Vous donnez le meilleur avec une large marge de manœuvre. La confiance et l'autonomie sont vos carburants. Donnez de la visibilité à votre manager pour que votre liberté repose sur la confiance.", contributeur:"Vous cherchez à influencer les décisions, pas seulement à les suivre. Être associé à ce qui vous concerne est essentiel à votre engagement. Choisissez vos combats pour renforcer votre voix." },
    reconnaissance: { resultats:"Vous avez besoin que vos résultats soient vus et nommés. Pour rester engagé, vos réussites doivent être explicitement soulignées.", effort:"Vous avez besoin que l'investissement, et pas seulement le résultat, soit reconnu. Un manager attentif au chemin parcouru nourrit votre engagement.", relation:"Vous vous nourrissez de la qualité du lien et de la considération. Une attention sincère vaut pour vous plus qu'une récompense formelle.", autonomie:"Pour vous, la plus belle reconnaissance est la confiance qu'on vous accorde : plus d'autonomie, plus de responsabilités." }
  };
  function carteDimensionsPlus(res){
    const ctx = res.contextuelPlus || {};
    if (!Object.keys(ctx).length) return '';
    const ordre = ['energie','collaboration','autorite','reconnaissance'];
    const blocs = ordre.filter(d => ctx[d] && DIM_PLUS_LABELS[d]).map(d => {
      const conf = DIM_PLUS_LABELS[d];
      const choisi = ctx[d];
      const defs = (((SINEA_DATA.contextuelles_plus || {}).dimensions || {})[d] || {}).description_profils || {};
      const pastilles = Object.entries(conf.profils).map(([key, label]) => {
        const tip = (defs[key] || '').replace(/"/g, '&quot;');
        return `<span class="dimc-opt ${key === choisi ? 'dimc-sel' : ''}"${tip ? ` data-tip="${tip}"` : ''}>${label}</span>`;
      }).join('');
      return `
        <div class="dimc-row">
          <div class="dimc-titre">${conf.titre} <span class="dimc-modele">${conf.modele}</span></div>
          <div class="dimc-opts">${pastilles}</div>
        </div>`;
    }).join('');
    return blocs ? `<div class="dimc-card">${blocs}</div>` : '';
  }
  // Badge de fiabilité de la passation (v144 : sérieux de la passation, la nuance vit à part)
  let profilPrecise = false; // passe à true quand la personne a répondu à la question de clarification
  function badgeFiabilite(res){
    const f = res.fiabilite;
    if (!f || f.score === undefined) return '';
    const couleur = f.score >= 80 ? '#3EAD8B' : (f.score >= 50 ? '#F9A876' : '#F98272');
    const tagPrecise = profilPrecise
      ? `<span class="r-fiab-precise">✓ Profil précisé</span>`
      : '';
    return `
      <div class="r-fiab" style="border-color:${couleur}40;background:${couleur}0d">
        <div class="r-fiab-txt"><div class="r-fiab-lab">Fiabilité de votre passation${tagPrecise}</div><div class="r-fiab-msg">${f.message || ''}</div></div>
        <div class="r-fiab-score" style="color:${couleur}">${f.score}%</div>
      </div>`;
  }
  function carteDimensions(res){
    const ctx = res.contextuel || {};
    if (!Object.keys(ctx).length) return '';
    const ordre = ['stress','motivation','risque','changement','conflit'];
    const blocs = ordre.filter(d => ctx[d] && DIM_LABELS[d]).map(d => {
      const conf = DIM_LABELS[d];
      const choisi = ctx[d];
      const defs = (((SINEA_DATA.contextuelles || {}).dimensions || {})[d] || {}).description_profils || {};
      // Plus d'infobulle au survol (coupée sur mobile) : la description du profil retenu
      // s'affiche directement sous les pastilles, toujours lisible quel que soit l'écran.
      const pastilles = Object.entries(conf.profils).map(([key, label]) => {
        const tip = (defs[key] || '').replace(/"/g, '&quot;');
        return `<span class="dimc-opt ${key === choisi ? 'dimc-sel' : ''}"${tip ? ` data-tip="${tip}"` : ''}>${label}</span>`;
      }).join('');
      const desc = defs[choisi] || '';
      return `
        <div class="dimc-row">
          <div class="dimc-titre">${conf.titre}</div>
          <div class="dimc-opts">${pastilles}</div>
          ${desc ? `<p class="dimc-desc">${desc}</p>` : ''}
        </div>`;
    }).join('');
    return blocs ? `<div class="dimc-card">${blocs}</div>` : '';
  }

  // Visuel : classement complet des 20 archétypes avec barres de score par famille
  // Vos compétences, la lecture Sinéa : le diagnostic juste avant le choix
  // du plan, pour que les actions répondent aux opportunités identifiées.
  function competencesRestitutionHtml(res){
    if (!window.Competences || !res || !res.scoresBigFive) return '';
    try {
      const dims = res.speDims || {};
      const poste = (dims.closing !== undefined || dims.objection !== undefined) ? 'commercial' : 'manager';
      const comps = window.Competences.scorer(res.scoresBigFive, res.naturelAdapte && res.naturelAdapte.ecarts, dims);
      const pri = window.Competences.prioriser(comps, poste);
      if (!pri.appuis.length && !pri.opportunites.length) return '';
      const coulFam2 = { RELATION: '#F98272', ACTION: '#E8951A', STRUCTURE: '#3EADFF', VISION: '#5E59C7' };
      const heros = pri.appuis.slice(0, 3).map(function (c) {
        const cc = coulFam2[c.famille] || '#3EADFF';
        return '<div class="cph" style="--c:' + cc + '"><b>' + c.nom + '</b><u>APPUI</u><span class="cph-bar"><i style="width:' + Math.round(c.expression) + '%"></i></span></div>';
      }).join('') + pri.opportunites.slice(0, 2).map(function (c) {
        const cc = coulFam2[c.famille] || '#E8951A';
        return '<div class="cph" style="--c:' + cc + '"><b>' + c.nom + '</b><u>OPPORTUNIT\u00c9</u><span class="cph-bar"><i style="width:' + Math.round(c.expression) + '%"></i></span></div>';
      }).join('');
      const CLEF = SINEA_DATA.familles_cle || {};
      const methodo = '<div class="cph-methodo"><p><b>' + window.Competences.REFERENTIEL.length + ' comp\u00e9tences r\u00e9parties dans les quatre familles</b>, chacune pes\u00e9e sur vos cinq grands traits. Le chiffre <b>nature</b> applique ces poids \u00e0 votre mesure, le chiffre <b>travail</b> vient de vos comportements d\u00e9clar\u00e9s. Deux chiffres, deux sources, la m\u00eame personne.</p>'
        + ['RELATION', 'ACTION', 'STRUCTURE', 'VISION'].map(function (k) {
            const noms = window.Competences.REFERENTIEL.filter(function (r2) { return r2.famille === k; }).map(function (r2) { return r2.nom; }).join(' \u00b7 ');
            const g2 = CLEF[k] || {};
            return '<div class="cph-met-l" style="--c:' + ((window.Competences.COULEURS_FAMILLES || {})[k] || '#8A879B') + '">'
              + (g2.symbole ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + g2.symbole + '</svg>' : '')
              + '<span>' + noms + '</span></div>';
          }).join('')
        + '<p class="cph-met-src">Fond\u00e9 sur le Big Five, le cadre le plus valid\u00e9 de la psychologie diff\u00e9rentielle. La conscience est le pr\u00e9dicteur le plus robuste de la performance professionnelle, Barrick et Mount, 1991.</p><p class="cph-met-rh">Les chiffres de l\u2019instrument sur notre population r\u00e9elle, stabilit\u00e9 comprise : <a href="methode.html" target="_blank" rel="noopener">la m\u00e9thode, en chiffres</a>.</p></div>';
      return `<div class="r-section-tag" role="heading" aria-level="3">Vos compétences, la lecture Sinéa</div>
        <p class="cph-intro">Vos trois forces d'abord, puis vos deux terrains \u00e0 investir. La suite montre d'o\u00f9 ils sortent.</p>
        <div class="cph-liste">${heros}</div>
        <p class="cph-liaison">Voici la carte compl\u00e8te, vos ${window.Competences.REFERENTIEL.length} comp\u00e9tences situ\u00e9es entre nature et travail.</p>
        <div id="cph-carte">
        <p class="r-hint">Le potentiel vient de votre nature, l'expression de votre comportement au travail. La carte situe vos ${window.Competences.REFERENTIEL.length} compétences en quatre zones de jeu.</p>
        <div class="r-card r-q16-card">
          <div class="q16-recit">${recitQ16(comps)}</div>
          <p class="q16-lecture">Lecture de la carte : l'horizontale mesure votre facilité naturelle, le potentiel. La verticale mesure ce que vous mobilisez réellement aujourd'hui, l'expression.</p>
          <div class="q16-zones">
            <div class="q16-zone q16-z-appui"><b>Vos appuis</b> · facile pour vous et déjà mobilisé, vos forces visibles au quotidien.</div>
            <div class="q16-zone q16-z-oppo"><b>À libérer</b> · plus facile que mobilisé, l'endroit où l'effort rapporte le plus vite.</div>
            <div class="q16-zone q16-z-sur"><b>En sur-régime</b> · mobilisé au-delà de votre facilité naturelle, tenez la posture en surveillant l'énergie.</div>
            <div class="q16-zone q16-z-veille"><b>En retrait</b> · peu facile et peu mobilisé, terrain d'observation, sans urgence.</div>
          </div>
          <div class="q16-flex">
            ${window.Visuels ? Visuels.quadrantSvg(comps) : ''}
            <div class="q16-legende">${comps.map(c2 => `<button type="button" class="q16-leg-i" data-comp="${c2.id}"><i style="background:${(window.Competences && Competences.COULEURS_FAMILLES && Competences.COULEURS_FAMILLES[c2.famille]) || '#999'}"></i>${echapHtml(c2.nom)}</button>`).join('')}</div>
          </div>
          <div id="q16-def" class="q16-def"></div>
          <p class="r-comp-pont">Touchez ou survolez une compétence de la liste pour l'allumer sur la carte et lire sa définition. Dans les pistes ci-dessous, choisissez au moins une action qui travaille vos opportunités : c'est là que l'effort rapporte le plus.</p>
        </div></div>
        <p class="cph-legende"><b>Nature</b>, ce que vos cinq traits portent d\u2019eux-m\u00eames. <b>Travail</b>, ce que vos r\u00e9ponses sur votre quotidien montrent. La carte croise les deux, chaque comp\u00e9tence situ\u00e9e dans votre propre paysage, autour de votre moyenne. Le cercle violet signale une comp\u00e9tence port\u00e9e par le travail au-del\u00e0 de la nature, et les cases hors diagonale s\u2019ouvrent quand nature et travail divergent.</p>
        <div class="cph-cle4">
          <div class="c4 c4-hg"><b>Tenues par l'effort</b><span>Vous les faites vivre au travail plus que votre nature ne les pousse.</span><em>Un rituel ou un outil les rendra moins co\u00fbteuses, et gardez un \u0153il sur votre \u00e9nergie.</em></div>
          <div class="c4 c4-hd"><b>Vos forces</b><span>Votre nature les porte et votre travail le confirme.</span><em>Prenez les sujets o\u00f9 elles comptent, elles tiendront.</em></div>
          <div class="c4 c4-bg"><b>En retrait</b><span>Les moins pr\u00e9sentes chez vous aujourd'hui.</span><em>Vous pouvez les laisser tranquilles, d\u00e9l\u00e9guer ou compenser, sauf si votre poste en d\u00e9pend.</em></div>
          <div class="c4 c4-bd"><b>\u00c0 r\u00e9veiller</b><span>Votre nature en porte plus que votre travail n'en montre.</span><em>Une occasion par semaine suffit \u00e0 les r\u00e9veiller.</em></div>
        </div>
        <p class="cph-liaison">Et pourquoi ces ${window.Competences.REFERENTIEL.length} comp\u00e9tences, pas d'autres :</p>
        ${methodo}`;
    } catch (e) { console.warn("[Sinéa]", e); return ''; }
  }

  function contenu(nom){ return SINEA_DATA.fiche(nom); }
  function recitQ16(comps) {
    try {
      const appuis = comps.filter(c => c.zone === 'appui').sort((a, b) => Math.min(b.potentiel, b.expression) - Math.min(a.potentiel, a.expression)).slice(0, 3);
      let html = appuis.map(c => '<p class="q16-r-l"><b>' + echapHtml(c.nom) + '</b> vous vient facilement (' + Math.round(c.potentiel) + ') et vous la mobilisez déjà (' + Math.round(c.expression) + ').</p>').join('');
      const sur = comps.filter(c => c.expression - c.potentiel >= 10).sort((a, b) => (b.expression - b.potentiel) - (a.expression - a.potentiel))[0];
      const oppo = comps.filter(c => c.zone === 'opportunite').sort((a, b) => (b.potentiel - b.expression) - (a.potentiel - a.expression))[0];
      if (sur) html += '<p class="q16-r-l q16-r-t"><b>' + echapHtml(sur.nom) + '</b> vous coûte plus qu\'il n\'y paraît : mobilisée à ' + Math.round(sur.expression) + ' pour une facilité de ' + Math.round(sur.potentiel) + '. Ménagez votre énergie.</p>';
      else if (oppo) html += '<p class="q16-r-l q16-r-t"><b>' + echapHtml(oppo.nom) + '</b> est votre marge la plus rapide : facilité ' + Math.round(oppo.potentiel) + ', encore mobilisée à ' + Math.round(oppo.expression) + '.</p>';
      return html;
    } catch (e) { return ''; }
  }

  function rarete(nom){ return SINEA_DATA.raretePour(nom); }
  // Rareté de la COMBINAISON dominant + secondaire (plus marquante que le dominant seul)
  function rareteCombinee(res){
    const dom = res.dominante;
    const sec = (res.secondaires && res.secondaires[0]) ? res.secondaires[0] : null;
    const rd = rarete(dom.nom);
    const surNDom = (rd && rd.pct) ? Math.max(2, Math.round(100 / rd.pct)) : null;
    if (!sec || !rd.pct) return Object.assign({}, rd, surNDom ? { surN: surNDom, affichage: '1 sur ' + surNDom.toLocaleString('fr-FR') } : {});
    const rs = rarete(sec.nom);
    if (!rs.pct) return Object.assign({}, rd, surNDom ? { surN: surNDom, affichage: '1 sur ' + surNDom.toLocaleString('fr-FR') } : {});
    // probabilité d'avoir cette paire (en %) : produit des deux proportions
    let pctCombi = (rd.pct * rs.pct) / 100;
    if (pctCombi <= 0) pctCombi = 0.01;
    // toujours exprimé en "1 sur N" : plus parlant qu'un pourcentage
    const surN = Math.max(2, Math.round(100 / pctCombi));
    const affichage = '1 sur ' + surN.toLocaleString('fr-FR');
    return { pct: null, affichage, surN, niveau: 'combinaison', combi: true };
  }
  function verbe(nom){ const p=SINEA_DATA.perso(nom); return p?(p.verbe_signature||p.role||p.axe||''):''; }
  function initiale(nom){ return nom.replace(/^(La |Le |L')/,'').charAt(0); }

  function radarSvg(radar, color){
    radar = radar || {};
    const fams=['RELATION','ACTION','STRUCTURE','VISION'], labels=['REL','ACT','STR','VIS'];
    const vals=fams.map(f=>radar[f]||0); const cx=120,cy=120,R=72,n=4;
    const ang=i=>(2*Math.PI*i/n)-Math.PI/2; let p='';
    [0.25,0.5,0.75,1].forEach(l=>{ const pts=vals.map((_,i)=>`${cx+Math.cos(ang(i))*R*l},${cy+Math.sin(ang(i))*R*l}`).join(' '); p+=`<polygon points="${pts}" fill="none" stroke="#E4E2DC" stroke-width="1"/>`; });
    vals.forEach((_,i)=>{ p+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(ang(i))*R}" y2="${cy+Math.sin(ang(i))*R}" stroke="#E4E2DC" stroke-width="1"/>`; });
    const dp=vals.map((v,i)=>`${cx+Math.cos(ang(i))*R*(v/100)},${cy+Math.sin(ang(i))*R*(v/100)}`).join(' ');
    p+=`<polygon points="${dp}" fill="${color}33" stroke="${color}" stroke-width="2.5"/>`;
    vals.forEach((v,i)=>{ const x=cx+Math.cos(ang(i))*R*(v/100),y=cy+Math.sin(ang(i))*R*(v/100); p+=`<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`; });
    labels.forEach((l,i)=>{ const lr=R+22,x=cx+Math.cos(ang(i))*lr,y=cy+Math.sin(ang(i))*lr; const a=Math.abs(Math.cos(ang(i)))<0.3?'middle':(Math.cos(ang(i))>0?'start':'end'); p+=`<text x="${x}" y="${y+4}" text-anchor="${a}" font-size="11" font-weight="600" font-family="Manrope" fill="#747474">${l}</text>`; });
    return `<svg class="r-radar-svg" viewBox="0 0 240 240">${p}</svg>`;
  }
  // Radar des styles commerciaux / leadership (n branches selon le référentiel)
  function radarStyleSpe(res, color){
    const type = res.diagType;
    const styles = STYLES_PAR_TYPE[type];
    const scores = res.speStyleScores || {};
    if (!styles || !Object.keys(scores).length) return '';
    const vals = styles.map(s => scores[s] || 0);
    const maxv = Math.max(...vals, 1); // normaliser sur le max
    const cx=140, cy=130, R=82, n=styles.length;
    const ang=i=>(2*Math.PI*i/n)-Math.PI/2; let p='';
    [0.25,0.5,0.75,1].forEach(l=>{ const pts=vals.map((_,i)=>`${cx+Math.cos(ang(i))*R*l},${cy+Math.sin(ang(i))*R*l}`).join(' '); p+=`<polygon points="${pts}" fill="none" stroke="#E4E2DC" stroke-width="1"/>`; });
    vals.forEach((_,i)=>{ p+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(ang(i))*R}" y2="${cy+Math.sin(ang(i))*R}" stroke="#E4E2DC" stroke-width="1"/>`; });
    const dp=vals.map((v,i)=>`${cx+Math.cos(ang(i))*R*(v/maxv)},${cy+Math.sin(ang(i))*R*(v/maxv)}`).join(' ');
    p+=`<polygon points="${dp}" fill="${color}33" stroke="${color}" stroke-width="2.5"/>`;
    vals.forEach((v,i)=>{ const x=cx+Math.cos(ang(i))*R*(v/maxv),y=cy+Math.sin(ang(i))*R*(v/maxv); p+=`<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`; });
    styles.forEach((st,i)=>{ const lr=R+24,x=cx+Math.cos(ang(i))*lr,y=cy+Math.sin(ang(i))*lr; const a=Math.abs(Math.cos(ang(i)))<0.3?'middle':(Math.cos(ang(i))>0?'start':'end'); p+=`<text x="${x}" y="${y+4}" text-anchor="${a}" font-size="11" font-weight="600" font-family="Manrope" fill="#747474">${STYLE_LABELS[st]||st}</text>`; });
    return `<svg viewBox="-20 0 320 260" width="100%" style="max-width:340px">${p}</svg>`;
  }

  // Encart de découverte : le style métier dominant mis en avant, avec son essence et le radar
  // Ouverture narrative du chapitre métier : pont entre le socle et le métier, voix de Néa
  function metierOuverture(res, color){
    const type = res.diagType;
    const titre = type==='manager' ? 'Votre management' : 'Votre approche commerciale';
    const recit = type==='manager'
      ? "Vous venez de découvrir qui vous êtes. Voyons maintenant ce que cela donne quand vous prenez la tête d'une équipe, votre façon de décider, de faire grandir, de trancher. Tout part de votre socle et prend ici une forme bien à vous."
      : "Vous venez de découvrir qui vous êtes. Voyons maintenant ce que cela donne face à un client, votre façon de convaincre, d'écouter, de conclure. Tout part de votre socle et prend ici une forme bien à vous.";
    return `<div class="spe-cover" style="--fam-color:${color}">
      <div class="spe-cover-kicker">Votre métier</div>
      <h2 class="spe-cover-titre">${titre}</h2>
      <div class="spe-cover-nea">
        <span class="spe-cover-nea-img"><img src="Nea_detoure_full.png.webp" alt="Néa" onerror="this.style.display='none'"/></span>
        <p class="spe-cover-nea-txt">${recit}</p>
      </div>
    </div>`;
  }

  // Temps de lecture avant la révélation du style, pour mettre en scène la découverte
  function heroRevealLoading(res){
    return `<div class="spe-hero spe-hero-loading" style="--fam-color:${_coulSpe}">
      <span class="spe-hero-load-img"><img src="Nea_detoure_full.png.webp" alt="Néa" onerror="this.style.display='none'"/></span>
      <div class="spe-hero-load-txt">Néa lit votre style<span class="spe-hero-dots"><i></i><i></i><i></i></span></div>
    </div>`;
  }

  function heroStyle(res, color){
    const type = res.diagType;
    const dom = res.speStyle;
    const styles = STYLES_PAR_TYPE[type];
    if (!dom || !styles) return '';
    _coulSpe = color;
    const kicker = type==='manager' ? 'Votre style de management dominant' : 'Votre style de vente dominant';
    // Temps 1 : tant que la personne n'a pas parié, on lui demande son intuition avant de révéler
    if (!pariStyle) {
      const q = type==='manager' ? 'Selon vous, quel manager êtes-vous ?' : 'Selon vous, quel vendeur êtes-vous ?';
      const chips = styles.map(s=>`<button type="button" class="spe-bet-chip" onclick="Result.parierStyle('${s}')">${STYLE_LABELS[s]||s}</button>`).join('');
      return `<div class="spe-hero spe-hero-bet" style="--fam-color:${color}">
        <div class="spe-bet-kicker">Avant de découvrir votre style</div>
        <div class="spe-bet-q">${q}</div>
        <div class="spe-bet-chips">${chips}</div>
        <div class="spe-bet-hint">Fiez-vous à votre instinct, puis découvrez votre style réel.</div>
      </div>`;
    }
    // Temps 2 : révélation du style dominant, avec le résultat du pari
    const scores = res.speStyleScores || {};
    const tri = styles.slice().sort((a,b)=>(scores[b]||0)-(scores[a]||0));
    const sec = tri.find(s=>s!==dom);
    const secLine = sec ? `<div class="spe-hero-sec">Nuancé par votre style <strong>${STYLE_LABELS[sec]||sec}</strong></div>` : '';
    let payoff;
    if (pariStyle === dom) {
      payoff = `<div class="spe-payoff spe-payoff-ok"><span class="spe-payoff-ic">✓</span>Bien vu, votre intuition rejoint votre style dominant.</div>`;
    } else {
      payoff = `<div class="spe-payoff"><span class="spe-payoff-ic">✦</span>Votre intuition penchait vers <strong>${STYLE_LABELS[pariStyle]||pariStyle}</strong>, et votre style dominant ressort <strong>${STYLE_LABELS[dom]||dom}</strong>.</div>`;
    }
    return `<div class="spe-hero" style="--fam-color:${color}">
      <div class="spe-hero-txt">
        <div class="spe-hero-kicker">${kicker}</div>
        <div class="spe-hero-nom">${STYLE_LABELS[dom]||dom}</div>
        <div class="spe-hero-essence">${STYLE_ESSENCE[dom]||''}</div>
        ${secLine}
        ${payoff}
      </div>
      <div class="spe-hero-radar"><div class="spe-hero-radar-lbl">Votre profil de styles</div>${radarStyleSpe(res, color)}</div>
    </div>`;
  }

  // Navigation ancrée vers les trois chapitres du bloc métier
  function navMetier(type){
    const labels = ['Qui vous êtes','Vous en situation','Votre progression'];
    return `<div class="spe-nav">${labels.map((l,i)=>`<button type="button" class="spe-nav-chip" onclick="document.getElementById('spe-ch${i+1}').scrollIntoView({behavior:'smooth',block:'start'})">${l}</button>`).join('')}</div>`;
  }

  // Guide situationnel : où le style dominant fait la différence, et les registres à activer
  function guideSituationnel(res){
    const type = res.diagType;
    const dom = res.speStyle;
    const list = STYLE_SITUATIONS[type];
    if (!list || !dom) return '';
    const rows = list.map(it=>{
      const moi = it.st===dom;
      return `<div class="spe-sit-row${moi?' spe-sit-moi':''}"><span class="spe-sit-s">${it.s}</span><span class="spe-sit-st">${STYLE_LABELS[it.st]||it.st}${moi?' · votre force':''}</span></div>`;
    }).join('');
    return `<div class="spe-sit">
      <div class="spe-sit-titre">Le bon style au bon moment</div>
      <div class="spe-sit-intro">Votre style dominant fait la différence dans certaines situations. Les autres registres se travaillent et s'activent selon le moment.</div>
      ${rows}
    </div>`;
  }

  // Petite pépite décalée : un fait surprenant et vrai, glissé pour faire sourire et apprendre.
  function pepite(texte, id){
    if (!texte) return '';
    return `<div class="r-pepite"${id ? ` id="${id}"` : ''}><span class="r-pepite-ico">✦</span><span class="r-pepite-txt">${texte}</span></div>`;
  }
  // Faits liés à la dimension Big Five la plus marquante du profil (pôle haut ou bas).
  const FAITS_BIGFIVE = {
    E: { high: "Le saviez-vous ? Parler en public arrive en tête des peurs humaines, devant la mort elle-même. Les profils expansifs comme vous font figure d'exception.",
         low:  "Le saviez-vous ? Le cerveau d'un introverti montre une activité plus intense face à la nouveauté. Votre quête de calme a une vraie base biologique." },
    A: { high: "Le saviez-vous ? Bâiller est contagieux surtout chez les personnes très empathiques. Votre attention aux autres se lit jusque dans ces petits réflexes.",
         low:  "Le saviez-vous ? Les personnes les plus directes négocient en moyenne de meilleurs salaires. Votre franc-parler est un atout mesurable." },
    C: { high: "Le saviez-vous ? Une étude célèbre montre que les enfants capables d'attendre une guimauve réussissaient mieux plus tard. Votre discipline est de cette trempe.",
         low:  "Le saviez-vous ? Beaucoup de grandes inventions sont nées d'un esprit qui suit ses impulsions. Votre spontanéité est un terrain fertile." },
    N: { high: "Le saviez-vous ? Garder son calme sous stress fait baisser le rythme cardiaque de l'entourage. Votre sang-froid agit littéralement sur les autres.",
         low:  "Le saviez-vous ? Une forte sensibilité émotionnelle va de pair avec une mémoire plus vive des détails. Votre radar intérieur est un don, pas un défaut." },
    O: { high: "Le saviez-vous ? Les cerveaux très ouverts à la nouveauté établissent davantage de connexions inattendues entre les idées. La vôtre carbure à ça.",
         low:  "Le saviez-vous ? S'appuyer sur l'éprouvé est la stratégie qui fait gagner le plus souvent au poker. Votre pragmatisme a ses lettres de noblesse." },
  };
  // Choisit le trait le plus extrême (le plus loin du centre 50) et renvoie le fait adapté.
  function faitBigFive(bf){
    let best = null, ecartMax = -1;
    ['E','A','C','N','O'].forEach(d => {
      const val = d === 'N' ? 100 - bf[d] : bf[d];
      const ecart = Math.abs(val - 50);
      if (ecart > ecartMax) { ecartMax = ecart; best = { d, val }; }
    });
    if (!best || ecartMax < 12) return ''; // profil trop central : pas de pépite forcée
    const f = FAITS_BIGFIVE[best.d];
    return best.val >= 50 ? f.high : f.low;
  }
  // Fait lié au coût d'adaptation (écart entre naturel et comportement au travail).
  const FAITS_COUT = {
    'faible': "Le saviez-vous ? Travailler proche de sa vraie nature réduit la fatigue mentale de fin de journée. Votre énergie vous remercie.",
    'modéré': "Le saviez-vous ? Le cerveau dépense de l'énergie réelle à jouer un rôle, comme un muscle qui force. Votre équilibre reste tout à fait tenable.",
    'élevé':  "Le saviez-vous ? Les acteurs de théâtre récupèrent après une représentation comme après un effort physique. Jouer un rôle au travail coûte vraiment de l'énergie.",
  };

  // v147 : netteté par trait. La bande autour du repère a la largeur de la dispersion
  // des réponses du trait (fiabilite.nuance.parTrait), la ligne sous la piste la nomme.
  // Seuils tirés de l'échelle de réponse : des réponses sur deux crans voisins restent
  // sous 17, des réponses partagées entre deux crans éloignés dépassent 28. Les fiches
  // enregistrées avant la v144 n'ont pas de dispersion par trait : ni bande ni ligne.
  const NETTETE_CLES = { E: 'extraversion', A: 'agreabilite', C: 'conscience', N: 'neuroticisme', O: 'ouverture' };
  function niveauNettete(disp) { return disp <= 20 ? 'net' : (disp <= 28 ? 'nuance' : 'situation'); }
  function spectres(bf, parTrait, candidat){
    const par = parTrait || {};
    const avecNettete = ['E','A','C','N','O'].some(d => typeof par[NETTETE_CLES[d]] === 'number');
    const lire = avecNettete ? '<div class="fv-legende r-nette-lire"><b>Comment lire.</b> Le repère marque votre position. La bande qui l\u2019entoure montre jusqu\u2019où vos réponses ont varié d\u2019une question à l\u2019autre, étroite quand le trait est net chez vous, large quand il change selon les situations.</div>' : '';
    // qualificatif selon la position sur l'axe
    const qualif = (v, low, high) => {
      if (v >= 78) return `très ${high.toLowerCase()}`;
      if (v >= 60) return `plutôt ${high.toLowerCase()}`;
      if (v >= 41) return 'équilibré';
      if (v >= 23) return `plutôt ${low.toLowerCase()}`;
      return `très ${low.toLowerCase()}`;
    };
    return lire + ['E','A','C','N','O'].map(d=>{
      const val=d==='N'?100-bf[d]:bf[d]; const [name,low,high]=BF_INFO[d];
      const q = qualif(val, low, high);
      const desc = (BF_ZONES[d] && (val >= 60 ? BF_ZONES[d].high : (val <= 40 ? BF_ZONES[d].low : BF_ZONES[d].mid))) || '';
      const disp = par[NETTETE_CLES[d]];
      let plage = '', ligne = '';
      if (typeof disp === 'number') {
        const g = Math.max(0, val - disp), dr = Math.min(100, val + disp);
        plage = `<div class="spectre-plage" style="left:${Math.round(g * 10) / 10}%;width:${Math.round((dr - g) * 10) / 10}%"></div>`;
        const niv = niveauNettete(disp);
        const txt = niv === 'net' ? 'Réponses nettes'
          : niv === 'nuance' ? 'Réponses nuancées selon le contexte'
          : 'Ce trait change selon les situations, ' + (candidat ? 'un bon sujet d\u2019échange.' : 'un bon sujet pour l\u2019échange avec votre formateur.');
        ligne = `<div class="spectre-nette sn-${niv}">${txt}</div>`;
      }
      return `<div class="spectre-row">
        <div class="spectre-top"><span class="spectre-name">${name}</span><span class="spectre-qualif">${q} \u00b7 <b class="spectre-val">${Math.round(val)}</b></span></div>
        <p class="spectre-desc">${desc}</p>
        <div class="spectre-ends"><span data-tip="${(POLE_TIPS[low]||'').replace(/"/g,'&quot;')}">${low}</span><span data-tip="${(POLE_TIPS[high]||'').replace(/"/g,'&quot;')}">${high}</span></div>
        <div class="spectre-track">
          <div class="spectre-grad"></div>
          <div class="spectre-fill" style="width:${val}%"></div>
          <div class="spectre-dot" style="left:${val}%"></div>${plage}
        </div>${ligne}</div>`;
    }).join('');
  }
  function schemaScience(nbRep){
    const n = nbRep || 45;
    return `<div class="sci-flow">
      <div class="sci-box"><div class="sci-n">${n}</div><div class="sci-l">réponses</div></div>
      <div class="sci-ar">→</div>
      <div class="sci-box"><div class="sci-n">5</div><div class="sci-l">dimensions</div></div>
      <div class="sci-ar">→</div>
      <div class="sci-box sci-dark"><div class="sci-n">1+2</div><div class="sci-l">archétypes</div></div>
    </div>`;
  }

  function render(res){
    // v144 : une fiche enregistrée en v1 se relit au nouveau format (sérieux de la passation, nuance à part)
    if (res && res.fiabilite && typeof Engine !== 'undefined' && Engine.normaliserFiabilite) res.fiabilite = Engine.normaliserFiabilite(res.fiabilite);
    RES = res;
    const dom=res.dominante, color=FAM[dom.famille];
    const dc=contenu(dom.nom), rar=rareteCombinee(res);
    const roles=['Dominante','Secondaire','Nuance'];

    // ---- Bloc spé (management ou commercial), affiché si le diagnostic en a une ----
    const dt = res.diagType || 'classic';
    if (dt !== 'classic') chargerParis(dt);
    let speBlocHtml = '';
    if (dt === 'manager') {
      speBlocHtml = `
      <div class="r-bloc" id="b-spe">
        ${metierOuverture(res, color)}
        <div id="spe-hero-zone">${heroStyle(res, color)}</div>
        ${navMetier('manager')}
        <div id="dimc-zone">${carteDimensionsSpe(res)}</div>
        ${guideSituationnel(res)}
        <div class="spe-chap" id="spe-ch1">
          <div class="spe-chap-head"><span class="spe-chap-num">1</span><h3>Qui vous êtes comme manager</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Comment votre personnalité nourrit votre management</div>
          <div class="r-ia" id="ia-mgmt_croisement"><div class="r-ia-tag">Votre ADN de manager</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre rapport à la délégation</div>
          <div class="r-ia" id="ia-dim_delegation"><div class="r-ia-tag">Votre délégation</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre style de feedback</div>
          <div class="r-ia" id="ia-dim_feedback"><div class="r-ia-tag">Votre feedback</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Exigence et bienveillance</div>
          <div class="r-ia" id="ia-dim_exigence"><div class="r-ia-tag">Votre curseur d'exigence</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <div class="spe-chap" id="spe-ch2">
          <div class="spe-chap-head"><span class="spe-chap-num">2</span><h3>Vous en situation</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos moments clés de manager</div>
          <div class="r-ia" id="ia-mgmt_moments_cles"><div class="r-ia-tag">Votre posture en situation</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos formulations en situation</div>
          <div class="r-ia" id="ia-mgmt_formulations"><div class="r-ia-tag">Vos mots à vous</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos leviers de motivation d'équipe</div>
          <div class="r-ia" id="ia-mgmt_motivation_equipe"><div class="r-ia-tag">Motiver votre équipe</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos contextes de réussite</div>
          <div class="r-ia" id="ia-mgmt_contextes_reussite"><div class="r-ia-tag">Analyse Sinéa</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <div class="spe-chap" id="spe-ch3">
          <div class="spe-chap-head"><span class="spe-chap-num">3</span><h3>Votre synthèse et votre progression</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Le manager que vous êtes</div>
          <div class="r-ia" id="ia-mgmt_synthese_leadership"><div class="r-ia-tag">En synthèse</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos angles morts et votre plan de progression</div>
          <div class="r-ia" id="ia-spe_plan"><div class="r-ia-tag">Votre plan de progression</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <button type="button" class="spe-fiche-btn" id="fiche-btn" onclick="Result.telechargerFiche('fiche-btn')">Ma fiche réflexe (1 page PDF)</button>
      </div>`;
    } else if (dt === 'commercial') {
      speBlocHtml = `
      <div class="r-bloc" id="b-spe">
        ${metierOuverture(res, color)}
        <div id="spe-hero-zone">${heroStyle(res, color)}</div>
        ${navMetier('commercial')}
        <div id="dimc-zone">${carteDimensionsSpe(res)}</div>
        ${guideSituationnel(res)}
        <div class="spe-chap" id="spe-ch1">
          <div class="spe-chap-head"><span class="spe-chap-num">1</span><h3>Qui vous êtes comme commercial</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Comment votre personnalité nourrit votre vente</div>
          <div class="r-ia" id="ia-com_croisement"><div class="r-ia-tag">Votre ADN de commercial</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre rapport au closing</div>
          <div class="r-ia" id="ia-dim_closing"><div class="r-ia-tag">Votre closing</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre posture face à l'objection</div>
          <div class="r-ia" id="ia-dim_objection"><div class="r-ia-tag">Face aux objections</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre tempérament commercial</div>
          <div class="r-ia" id="ia-dim_chasseur"><div class="r-ia-tag">Analyse Sinéa</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <div class="spe-chap" id="spe-ch2">
          <div class="spe-chap-head"><span class="spe-chap-num">2</span><h3>Vous en situation</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos moments clés de vente</div>
          <div class="r-ia" id="ia-com_moments_cles"><div class="r-ia-tag">Votre posture en situation</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos formulations en situation</div>
          <div class="r-ia" id="ia-com_formulations"><div class="r-ia-tag">Vos mots à vous</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Votre style de relation client</div>
          <div class="r-ia" id="ia-com_relation_client"><div class="r-ia-tag">Analyse Sinéa</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos contextes de réussite commerciale</div>
          <div class="r-ia" id="ia-com_contextes_reussite"><div class="r-ia-tag">Analyse Sinéa</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <div class="spe-chap" id="spe-ch3">
          <div class="spe-chap-head"><span class="spe-chap-num">3</span><h3>Votre synthèse et votre progression</h3></div>
          <div class="r-section-tag" role="heading" aria-level="3">Le commercial que vous êtes</div>
          <div class="r-ia" id="ia-com_synthese_vendeur"><div class="r-ia-tag">En synthèse</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
          <div class="r-section-tag" role="heading" aria-level="3">Vos angles morts et votre plan de progression</div>
          <div class="r-ia" id="ia-spe_plan"><div class="r-ia-tag">Votre plan de progression</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        </div>
        <button type="button" class="spe-fiche-btn" id="fiche-btn" onclick="Result.telechargerFiche('fiche-btn')">Ma fiche réflexe (1 page PDF)</button>
      </div>`;
    }

    // ---- Sommaire dynamique (reflète les blocs réellement présents) ----
    const modeCandidat = res.modeCampagne === 'recrutement';
    // La lecture d'un module métier ouvre son propre sommaire, celui de ses
    // trois chapitres. Le sommaire du socle appartient à la lecture du socle.
    const lectureSpe = (dt === 'manager' || dt === 'commercial');
    const tocItems = lectureSpe ? [
      { href: 'spe-ch1', label: dt === 'manager' ? 'Qui vous êtes comme manager' : 'Qui vous êtes comme commercial' },
      { href: 'spe-ch2', label: 'Vous en situation' },
      { href: 'spe-ch3', label: 'Votre synthèse et votre progression' },
    ] : modeCandidat ? [
      { href: 'b0', label: 'Comprendre la méthode' },
      { href: 'b-familles', label: 'Les 4 familles' },
      { href: 'b1', label: 'Vous connaître' },
    ] : [
      { href: 'b0', label: 'Comprendre la méthode' },
      { href: 'b-familles', label: 'Les 4 familles' },
      { href: 'b1', label: 'Vous connaître' },
      { href: 'b-dims', label: 'Vos dimensions profondes' },
      { href: 'b-pilotage', label: 'Vos dimensions de pilotage' },
      { href: 'b2', label: 'Lire les autres' },
      { href: 'b3', label: 'Passer à l\'action' },
    ];
    if (!lectureSpe && !modeCandidat && dt === 'manager') tocItems.push({ href: 'b-spe', label: 'Votre management' });
    else if (!lectureSpe && !modeCandidat && dt === 'commercial') tocItems.push({ href: 'b-spe', label: 'Votre approche commerciale' });
    const tocHtml = tocItems.map((it, i) =>
      `<a href="#${it.href}" class="r-toc-i"><span class="r-toc-n">${String(i + 1).padStart(2, '0')}</span><span>${it.label}</span></a>`
    ).join('');

    document.getElementById('r-kicker').textContent='Votre archétype';
    document.getElementById('r-archetype').textContent=dom.nom;
    const epHero=document.getElementById('r-epithete'); if(epHero){ epHero.textContent=res.epithete||''; epHero.style.display=res.epithete?'':'none'; }
    document.getElementById('r-verb').textContent=verbe(dom.nom);
    chargerSignature(res);
    document.getElementById('r-hero').style.setProperty('--fam-color',color);
    document.getElementById('screen-result').style.setProperty('--fam-color',color);
    try {
      const heroC = document.getElementById('r-hero');
      let carteP = document.getElementById('r-hero-carte');
      const slugC = (res && res.dominante) ? SINEA_DATA.image(res.dominante.nom) : '';
      if (slugC) {
        if (!carteP) { carteP = document.createElement('div'); carteP.id = 'r-hero-carte'; carteP.className = 'r-hero-carte'; heroC.appendChild(carteP); }
        carteP.innerHTML = '<img src="' + ((window.App && App.srcPerso) ? App.srcPerso(slugC) : slugC + '.webp') + '" alt="' + (res.dominante.nom || '') + '"/>';
      }
    } catch (e) {}
    var _spb=document.getElementById('b-spe'); if(_spb)_spb.style.setProperty('--fam-color',color);
    initRevelationBlocs();
    const portrait=document.getElementById('r-portrait-img'); portrait.src=img(dom.nom); portrait.alt=dom.nom;

    const blendSegs=Object.entries(res.blend).map(([nom,pct])=>{
      const fam=nom===dom.nom?dom.famille:(res.secondaires.find(s=>s.nom===nom)?.famille||'RELATION');
      return `<div class="r-blend-seg" style="flex:${pct};background:${FAM[fam]}">${pct}%</div>`;}).join('');
    const chips=Object.entries(res.blend).map(([nom,pct],i)=>{
      const fam=nom===dom.nom?dom.famille:(res.secondaires.find(s=>s.nom===nom)?.famille||'RELATION');
      return `<div class="r-chip"><span class="r-chip-dot" style="background:${FAM[fam]}"></span><b>${nom}</b><span class="r-chip-role">${roles[i]||''}</span></div>`;}).join('');

    const secHtml=res.secondaires.map(s=>{
      const sc=contenu(s.nom); const col=FAM[s.famille];
      return `<div class="r-sec" style="--fam-color:${col}">
        <div class="r-sec-head"><div class="r-sec-badge" style="background:${col}">${initiale(s.nom)}</div>
          <div><div class="r-sec-name">${s.nom}</div><div class="r-sec-fam" style="color:${col}">${s.famille}</div></div></div>
        <p class="r-sec-ess">${sc.essence||''}</p></div>`;}).join('');

    const forcesProposees=[...(dc.forces||[]), ...forcesSituationnelles(res)];
    const forcesVal=forcesProposees.map((f,i)=>validItem('force',i,f)).join('');
    const vigVal=(dc.vigilance||[]).map((v,i)=>validItem('vigilance',i,v)).join('');
    const levVal=(dc.leviers||[]).map((l,i)=>validItem('levier',i,l)).join('');

    const cles=SINEA_DATA.cles_familles||{};
    const famBlocks=['RELATION','ACTION','STRUCTURE','VISION'].map(f=>{
      const k=cles[f]; if(!k) return '';
      const mine=f===dom.famille;
      const faire=(k.communiquer?.a_faire||[]).map(x=>`<li>${x}</li>`).join('');
      const eviter=(k.communiquer?.a_eviter||[]).map(x=>`<li>${x}</li>`).join('');
      return `<div class="r-fam" style="--fam-color:${FAM[f]}">
        <div class="r-fam-head"><span class="r-fam-name" style="color:${FAM[f]}">${f}</span>${mine?'<span class="r-fam-mine">Votre famille</span>':''}</div>
        <p class="r-fam-rec">${k.reconnaitre||''}</p>
        <div class="r-fam-grid">
          <div><span class="r-fc-t r-fc-do">À faire</span><ul class="r-do">${faire}</ul></div>
          <div><span class="r-fc-t r-fc-dont">À éviter</span><ul class="r-dont">${eviter}</ul></div>
        </div></div>`;}).join('');

    const maCle=cles[dom.famille]||{};
    const conflitRows=['RELATION','ACTION','STRUCTURE','VISION'].filter(f=>f!==dom.famille).map(f=>{
      const k=cles[f]; if(!k) return '';
      return `<div class="r-cf-row"><div class="r-cf-badge" style="background:${FAM[f]}">${f[0]}</div>
        <div><b style="color:${FAM[f]}">${f}</b><p>${k.en_conflit||''}</p></div></div>`;}).join('');

    // Bandeau d'accès rapide vers la partie spé (commercial / manager)
    let accesRapide = '';
    if (dt === 'commercial' || dt === 'manager') {
      const labelSpe = dt === 'commercial' ? 'votre approche commerciale' : 'votre management';
      accesRapide = `<a href="#b-spe" class="r-acces-rapide"><span class="r-acces-rapide-txt">Accéder directement à ${labelSpe}</span><span class="r-acces-rapide-fleche">↓</span></a>`;
    }

    const html=`
      <p class="r-essence">${dc.essence||''}</p>

      <div class="r-toc">${tocHtml}</div>
      ${accesRapide}
      </div>

      <div class="r-bloc" id="b0">
        <div class="r-bloc-head"><span class="r-bloc-tag">Méthode</span><h2>Comment ce portrait est établi</h2></div>
        ${schemaScience(dt === 'classic' ? 55 : 91)}
        <div class="r-card"><p>Votre profil repose sur le <b>Big Five</b>, le modèle de personnalité le plus validé scientifiquement. Vos réponses se traduisent en cinq dimensions, puis en archétypes qui les rendent vivantes.</p></div>
        <div class="r-sinea-but">
          <div class="r-sinea-but-h">Ce que Sinéa Profile vous apporte</div>
          <div class="r-sinea-but-grid">
            <div class="r-sinea-but-it"><div class="r-sinea-but-ic">◈</div><div class="r-sinea-but-t">Mieux vous connaître</div><div class="r-sinea-but-d">Un portrait nuancé de vos forces, vos moteurs et votre façon de fonctionner.</div></div>
            <div class="r-sinea-but-it"><div class="r-sinea-but-ic">❋</div><div class="r-sinea-but-t">Mieux interagir avec les autres</div><div class="r-sinea-but-d">Comprendre vos relations et adapter votre posture pour mieux collaborer.</div></div>
            <div class="r-sinea-but-it"><div class="r-sinea-but-ic">⚡</div><div class="r-sinea-but-t">Passer à l'action</div><div class="r-sinea-but-d">Des pistes concrètes pour faire grandir vos talents au quotidien.</div></div>
          </div>
        </div>
        <div class="r-card">${badgeFiabilite(res)}<p style="margin:0"><b>Pourquoi vos réponses sont fiables.</b> Nos questions utilisent un choix forcé, sans réponse neutre, ce qui limite le biais de complaisance. Votre profil mêle plusieurs archétypes, car une personne réelle ne tient jamais dans une seule case.</p></div>
      </div>

      <div class="r-bloc" id="b-familles">
        <div class="r-bloc-head"><span class="r-bloc-tag">Le système</span><h2>Les 4 familles de profils</h2></div>
        <div id="famille-clef"></div>
        <div class="r-familles-grid">${htmlFamilles(dom.famille)}</div>
      </div>

      <div class="r-bloc" id="b1">
        <div class="r-bloc-head"><span class="r-bloc-tag">Bloc 1</span><h2>Vous connaître en profondeur</h2></div>
        ${neaSection('Commençons par l\'essentiel : vous. Voici ce que vos réponses disent de votre façon de fonctionner.')}
        <div class="r-section-tag" role="heading" aria-level="3">Qui vous êtes</div>
        <div class="r-ia" id="ia-ouverture"><div class="r-ia-tag">Votre portrait</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Comment vos forces jouent ensemble</div>
        <div class="r-card r-blend-card"><div class="r-blend">${blendSegs}</div><div class="r-chips">${chips}</div></div>
        <div class="r-ia" id="ia-alchimie"><div class="r-ia-tag">Lecture croisée</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div id="ia-dynamiques"><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Vos forces secondaires</div>
        <div class="r-secs-grid">${secHtml}</div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre tempérament</div>
        <div class="r-card"><div class="r-temperament"><div class="r-radar">${radarSvg(res.radarFamilles,color)}</div><div class="r-spectres">${spectres(res.scoresBigFive, res.fiabilite && res.fiabilite.nuance && res.fiabilite.nuance.parTrait, res.modeCampagne === 'recrutement')}</div></div>${pepite(faitBigFive(res.scoresBigFive), 'pepite-trait')}</div>
        <div class="r-ia" id="ia-bigfive"><div class="r-ia-tag">Ce que révèle le croisement de vos dimensions</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre naturel et votre adaptation au travail</div>
        <p class="r-hint">L'écart entre qui vous êtes spontanément et comment vous agissez au travail révèle où vous fournissez un effort.</p>
        ${carteNaturelAdapte(res)}
        <div class="r-ia" id="ia-naturel"><div class="r-ia-tag">Naturel et adaptation, dimension par dimension</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Vos tensions intérieures</div>
        <div id="ia-tensions"><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Vous en situation</div>
        <div class="r-ia" id="ia-situation"><div class="r-ia-tag">Votre profil en action</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Vos forces, à valider</div>
        <p class="r-hint">Cochez-en deux ou trois : vos choix orientent votre plan d'action et vos défis.</p>
        <p class="r-hint">Cochez ce qui résonne le plus chez vous : <b>vos choix orientent les plans d'action et les défis</b> que nous vous proposerons ensuite.</p>
        <div class="r-validables-grid">${forcesVal}</div>
        <div class="r-section-tag" role="heading" aria-level="3">La matrice de votre personnalité</div>
        <p class="r-hint">Une vue d'ensemble de vos forces, vigilances, leviers de développement et points de friction.</p>
        ${matriceSwot(res)}
      </div>

      <div class="r-bloc" id="b-dims">
        <div class="r-bloc-head"><span class="r-bloc-tag">Approfondissement</span><h2>Vos dimensions profondes</h2></div>
        <p class="r-bloc-intro">Cinq registres révèlent comment vous fonctionnez face aux situations clés du quotidien professionnel.</p>
        <div class="r-section-tag" role="heading" aria-level="3">Votre profil en un coup d'œil</div>
        ${carteDimensions(res)}
        <div class="r-section-tag" role="heading" aria-level="3">Votre rapport au stress</div>
        <div class="r-ia" id="ia-dim_stress"><div class="r-ia-tag">Sous tension</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Vos moteurs profonds</div>
        <div class="r-ia" id="ia-dim_motivation"><div class="r-ia-tag">Vos moteurs</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre rapport au risque</div>
        <div class="r-ia" id="ia-dim_risque"><div class="r-ia-tag">Votre boussole</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre rapport au changement</div>
        <div class="r-ia" id="ia-dim_changement"><div class="r-ia-tag">Face au mouvement</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre posture face au conflit</div>
        <div class="r-ia" id="ia-dim_conflit"><div class="r-ia-tag">Dans la friction</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">La synthèse de vos dimensions profondes</div>
        <div class="r-ia r-ia-synthese" id="ia-dim_synthese"><div class="r-ia-tag">Le fil conducteur</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        ${Object.keys(res.contextuelPlus || {}).length ? `
        <div class="r-bloc-head" id="b-pilotage" style="margin-top:34px"><span class="r-bloc-tag">Pilotage</span><h2>Vos dimensions de pilotage</h2></div>
        <p class="r-bloc-intro">Quatre dimensions, fondées sur la Self-Determination Theory et le modèle SMART, révèlent comment vous piloter et travailler avec vous au quotidien.</p>
        <div class="r-section-tag" role="heading" aria-level="3">Vos dimensions en un coup d'œil</div>
        ${carteDimensionsPlus(res)}
        <div class="r-section-tag" role="heading" aria-level="3">Votre énergie et votre rythme</div>
        <div class="r-ia" id="ia-dim_energie"><div class="r-ia-tag">Votre tempo</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre mode de collaboration</div>
        <div class="r-ia" id="ia-dim_collaboration"><div class="r-ia-tag">Avec les autres</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre rapport au cadre</div>
        <div class="r-ia" id="ia-dim_autorite"><div class="r-ia-tag">Vous et le cadre</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Ce qui nourrit votre engagement</div>
        <div class="r-ia" id="ia-dim_reconnaissance"><div class="r-ia-tag">Votre carburant</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">La synthèse de votre pilotage</div>
        <div class="r-ia r-ia-synthese" id="ia-pilotage_synthese"><div class="r-ia-tag">Votre mode d'emploi managérial</div><p class="r-prive-note">Visible par vous seul. \u00c0 partager si vous le souhaitez.</p><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>` : ''}
      </div>

      <div class="r-bloc" id="b2">
        <div class="r-bloc-head"><span class="r-bloc-tag">Bloc 2</span><h2>Lire et comprendre les autres</h2></div>
        ${neaSection('Maintenant que je vous cerne, voyons comment vous percevez les autres et créez du lien.')}
        <p class="r-bloc-intro">Votre profil vous offre une grille de lecture des autres. En identifiant la famille de vos interlocuteurs, vous adaptez votre communication et désamorcez les tensions plus vite.</p>
        <div class="r-section-tag" role="heading" aria-level="3">Votre carte des familles</div>
        <div class="r-card"><div class="r-radar">${radarSvg(res.radarFamilles,color)}</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Communiquer avec chaque famille</div>
        <div class="r-fams-grid">${famBlocks}</div>
        <div class="r-section-tag" role="heading" aria-level="3">Gérer les conflits</div>
        <div class="r-card"><div class="r-ia-tag">Votre style en conflit</div><p style="margin:0">${maCle.mon_conflit||maCle.en_conflit||''}</p></div>
        <p class="r-hint">Désamorcer selon le profil d'en face :</p>
        <div class="r-cf-grid">${conflitRows}</div>
        <div class="r-section-tag" role="heading" aria-level="3">Vos angles morts relationnels</div>
        <div class="r-ia" id="ia-angles"><div class="r-ia-tag">Vos angles morts</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
        <div class="r-ia" id="ia-angles-coaching"><div class="r-ia-tag">Pour progresser sur vos angles morts</div><div class="r-ia-loading"><span class="mini-spin"></span>Analyse...</div></div>
      </div>

      <div class="r-bloc" id="b3">
        <div class="r-bloc-head"><span class="r-bloc-tag">Bloc 3</span><h2>Passer à l'action</h2></div>
        ${neaSection('Place au concret. Voici comment transformer cette lecture en élan, à votre main.')}
        <div class="r-section-tag" role="heading" aria-level="3">Vos points de vigilance</div>
        <p class="r-hint">Lesquels aimeriez-vous travailler ?</p>
        <div class="r-validables-grid">${vigVal}</div>
        ${levVal ? `<div class="r-section-tag" role="heading" aria-level="3">Vos leviers de développement</div>
        <p class="r-hint">Lesquels aimeriez-vous explorer ?</p>
        <div class="r-validables-grid">${levVal}</div>` : ''}
        <div class="r-section-tag" role="heading" aria-level="3">Votre moteur</div>
        <div class="r-validable r-val-moteur" id="v-moteur-0" onclick="Result.toggleValid('moteur',0)"><div class="r-val-check">✓</div><p>${dc.moteur||''}</p></div>
        ${competencesRestitutionHtml(res)}
        <div class="r-section-tag" role="heading" aria-level="3">Vos pistes d'action</div>
        <div class="r-ia" id="ia-actions"><div class="r-ia-tag">L'IA propose, vous choisissez</div><p class="r-hint" style="margin-top:0">Sélectionnez les habitudes à développer.</p><div class="r-ia-loading"><span class="mini-spin"></span>Génération...</div></div>
        <div class="r-section-tag" role="heading" aria-level="3">Votre signature</div>
        <div id="combinaison-clef"></div>
      </div>

      ${speBlocHtml}

      <div class="r-mode-emploi" id="mode-emploi-bloc" style="display:none;">
        <div class="r-me-head">
          <div class="r-me-kicker">Hors norme</div>
          <h2 class="r-me-title" id="mode-emploi-titre">Le mode d'emploi de moi-même</h2>
          <p class="r-me-sub">Une fiche à partager à votre équipe pour mieux travailler ensemble.</p>
        </div>
        <div class="r-me-card" id="mode-emploi-contenu"></div>
      </div>

      <div class="r-carte-bloc" id="carte-bloc">
        <div class="r-me-head">
          <div class="r-me-kicker">À partager</div>
          <h2 class="r-me-title">Votre carte d'archétype</h2>
          <p class="r-me-sub">Téléchargez votre carte et partagez votre profil sur LinkedIn.</p>
        </div>
        <div class="r-carte-preview" id="carte-preview"></div>
        <button class="r-carte-btn" id="carte-share-btn">Télécharger ma carte</button>
        <button class="r-carte-btn r-pdf-btn" id="portrait-pdf-btn" onclick="Result.telechargerPortrait()" style="display:none;margin-top:10px;background:#1A1A2E">Télécharger mon portrait complet (PDF)</button>
      </div>

      <div class="r-chat-bloc" id="chat-bloc">
        <div class="r-me-head">
          <div class="r-chat-nea"><img class="r-chat-nea-vid" src="Nea_detoure_full.png.webp" alt="Néa, votre coach" /></div>
          <div class="r-me-kicker">Vos 3 questions</div>
          <h2 class="r-me-title">Vos questions à Néa</h2>
          <p class="r-me-sub">Néa a lu votre portrait. Elle vous accorde trois vœux : trois questions sur vous, pour aller plus loin. <span class="r-chat-compteur" id="chat-compteur"></span></p>
        </div>
        <div class="r-chat-window" id="chat-window">
          <div class="r-chat-suggestions" id="chat-suggestions"></div>
        </div>
        <div class="r-chat-input-row">
          <input class="r-chat-input" id="chat-input" type="text" placeholder="Posez une question sur vous..." maxlength="500" />
          <button class="r-chat-send" id="chat-send" aria-label="Envoyer">→</button>
        </div>
      </div>

      <!-- v142 : les compatibilites vivent dans Mon espace, le portrait ne les repete plus -->
      </div>

      <div class="r-fin-cta r-cloture">
        <div class="r-cloture-kicker">Fin de lecture</div>
        <h3 class="r-cloture-titre">Ce portrait est le vôtre.</h3>
        <p>Il vit désormais dans votre espace, avec votre plan d'action et votre coach.</p>
        <div class="r-noter"><span class="r-noter-txt">Une minute pour nous dire ce qu'il vaut, c'est ce qui le fait progresser.</span><button type="button" class="r-noter-btn" onclick="Result.ouvrirNotation()">Je donne mon avis</button></div>
        <div class="r-sortie"><button class="btn-primary btn-light r-cta-espace" onclick="App.goToEspace()">Accéder à mon espace</button></div>
      </div>
    `;
    document.getElementById('r-body').innerHTML=html;

    // ---- Découverte guidée : le personnage d'abord, le coach au clic ----
    if (res.modeCampagne === 'recrutement') appliquerModeCandidat();
    installerCtaDecouverte(dom, res);

    // ---- Question de clarification : seulement en cas de doute, jamais en recrutement ----
    if (res.modeCampagne !== 'recrutement') preparerClarification(res);

    // ---- Questions ouvertes au DÉBUT de la restitution (pic de motivation) + miroir ----
    if (res.modeCampagne !== 'recrutement') {
      // récupérer l'intention saisie avant le test pour le pré-remplissage et le miroir
      if (res.reponsesOuvertes && res.reponsesOuvertes.intention && !openAnswers.intention) openAnswers.intention = res.reponsesOuvertes.intention;
      installerQuestionsRestitution(res);
      // Miroir : la restitution fait écho aux mots écrits par la personne (forces + clôture).
      poserMiroirs();
    }

    // Câbler la carte partageable (aperçu + bouton de téléchargement)
    const carteSlug = img(dom.nom).replace('.webp', '');
    const cartePreview = document.getElementById('carte-preview');
    const famKeyCarte = (dom.famille || '').toUpperCase();
    const famCarte = COULEURS_FAMILLE[famKeyCarte] || COULEURS_FAMILLE.VISION;
    if (cartePreview) {
      cartePreview.innerHTML = `
        <div class="r-carte-mini" style="background:linear-gradient(145deg, ${famCarte.c1}, ${famCarte.c2});">
          <div class="r-carte-mini-logo">SINÉA</div>
          <div class="r-carte-mini-perso"><img src="${img(dom.nom)}" alt="${dom.nom}"/>${SINEA_DATA.embleme(dom.nom)?`<span class="r-carte-mini-emb" style="color:${famCarte.c1}">${SINEA_DATA.embleme(dom.nom).svg}</span>`:''}</div>
          <div class="r-carte-mini-kicker">Mon archétype</div>
          <div class="r-carte-mini-nom">${dom.nom}</div>
          ${res.epithete?`<div class="r-carte-mini-fac">${res.epithete}</div>`:''}
          <div class="r-carte-mini-fam">Famille ${famCarte.label}</div>
        </div>`;
    }
    const carteBtn = document.getElementById('carte-share-btn');
    const prenomUser = (window.App && App.getPrenom) ? App.getPrenom() : '';
    if (carteBtn) carteBtn.onclick = () => genererCarte(dom.nom, dom.famille, carteSlug, prenomUser, res.epithete||'');

    // Câbler le chat avec l'archétype
    initChat(dom, res);

    // Remplir les compatibilités d'équipe
    const compatGrid = document.getElementById('compat-grid');
    // v142 : plus de doublon, l'espace porte seul les compatibilites (Result.htmlCompatibilites reste servi au controleur).

    generateIA(res);
  }

  // ============================================================
  // LE CHAT AVEC SON ARCHÉTYPE
  // ============================================================
  // Base unique du backend : un seul endroit à changer en cas de migration de domaine.
  const API_BASE = "https://sinea-profile-ia.vercel.app/api";
  const CHAT_URL = API_BASE + "/chat";
  const PDF_URL = API_BASE + "/pdf_portrait";

  // ----- Portrait PDF premium (visible si un token individuel est présent dans l'URL) -----
  function lireToken(){
    try { return new URLSearchParams(location.search).get('token') || null; } catch(e){ return null; }
  }
  let emailCourant = '';
  function setEmail(e){ emailCourant = e || ''; }

  const SIGNATURE_URL = API_BASE + "/signature";
  // Génère la "signature" de la personne (tête de restitution) via l'IA, et l'affiche.
  // Pendant le calcul : un état d'attente discret. Si l'IA échoue : on masque proprement
  // (la restitution reste complète sans elle, jamais d'erreur visible).
  function chargerSignature(res){
    const box = document.getElementById('r-signature');
    if (!box) return;
    const dom = res.dominante || {};
    box.innerHTML = `
      <div class="r-sign-card r-sign-loading">
        <div class="r-sign-nea"><img class="r-sign-nea-vid" src="Nea_detoure_full.png.webp" alt="Néa, votre coach" /></div>
        <div class="r-sign-wait"><span></span><span></span><span></span></div>
        <p class="r-sign-waittxt">Néa rédige votre signature...</p>
      </div>`;
    const payload = {
      dominante: res.dominante,
      secondaires: res.secondaires,
      scoresBigFive: res.scoresBigFive,
      naturelAdapte: res.naturelAdapte,
      reponses_ouvertes: (res.reponsesOuvertes || {})
    };
    fetch(SIGNATURE_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(r => r.json()).then(data => {
      if (!data || !data.ok || !data.signature) { box.innerHTML = ''; return; }
      afficherSignature(box, data.signature, res);
    }).catch(() => { box.innerHTML = ''; });
  }

  function afficherSignature(box, sig, res){
    const fiab = (res.fiabilite && res.fiabilite.score !== undefined) ? res.fiabilite.score : null;
    box.innerHTML = `
      <div class="r-sign-card">
        <div class="r-sign-essence">${escapeHtmlR(sig.essence || '')}</div>
        <div class="r-sign-grid">
          <div class="r-sign-item">
            <div class="r-sign-lab">Votre force rare</div>
            <p>${escapeHtmlR(sig.force_rare || '')}</p>
          </div>
          <div class="r-sign-item">
            <div class="r-sign-lab">Votre tension</div>
            <p>${escapeHtmlR(sig.tension || '')}</p>
          </div>
          <div class="r-sign-item">
            <div class="r-sign-lab">Votre prochain pas</div>
            <p>${escapeHtmlR(sig.prochain_pas || '')}</p>
          </div>
        </div>
        <div class="r-sign-foot">Fondé sur le modèle des Big Five, le standard scientifique international${fiab !== null ? ` · Fiabilité de votre passation ${fiab}%` : ''}</div>
      </div>`;
  }

  function escapeHtmlR(s){ return String(s == null ? '' : s).replace(/[&<>]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[m])); }
  function initPortraitPdf(){
    const dispo = lireToken() || emailCourant;
    const btn = document.getElementById('portrait-pdf-btn');
    if (btn && dispo) btn.style.display = '';
    // bouton compact en HAUT de la restitution (dans le hero)
    const hero = document.getElementById('r-hero');
    if (hero && dispo && !document.getElementById('portrait-pdf-haut')) {
      const b = document.createElement('button');
      b.id = 'portrait-pdf-haut';
      b.className = 'r-hero-pdf';
      b.type = 'button';
      b.textContent = 'Télécharger mon portrait PDF';
      b.onclick = () => telechargerPortrait('portrait-pdf-haut');
      hero.appendChild(b);
    }
  }
  // Détection mobile : iOS/Android ignorent l'attribut download sur un blob.
  // Sur mobile on ouvre le PDF dans un onglet (lecture + partage/enregistrement natif),
  // sur desktop on déclenche un vrai téléchargement.
  function estMobile(){
    return /Android|iPhone|iPad|iPod|Mobile|Silk/i.test(navigator.userAgent || '') ||
           (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent || ''));
  }
  function remettreFichier(blob, nomFichier, fenetrePreouverte){
    const url = URL.createObjectURL(blob);
    if (estMobile()){
      // une fenêtre pré-ouverte au clic évite le blocage de pop-up ; sinon on tente l'ouverture
      if (fenetrePreouverte && !fenetrePreouverte.closed){ fenetrePreouverte.location = url; }
      else { const w = window.open(url, '_blank'); if (!w) location.href = url; }
      setTimeout(()=>URL.revokeObjectURL(url), 60000);
      return true; // ouvert en onglet
    }
    const a = document.createElement('a');
    a.href = url; a.download = nomFichier;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 4000);
    return false; // téléchargé
  }

  const FICHE_URL = API_BASE + "/fiche_reflexe";
  async function telechargerFiche(btnId){
    const btn = document.getElementById(btnId || 'fiche-btn');
    const token = lireToken();
    if ((!token && !emailCourant) || !btn) return;
    const texte = btn.textContent;
    const preFenetre = estMobile() ? window.open('', '_blank') : null;
    btn.textContent = 'Génération de votre fiche…';
    btn.disabled = true;
    try {
      const rep = await fetch(FICHE_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(token ? { token } : { email: emailCourant }) });
      if (!rep.ok) throw new Error('génération indisponible');
      const blob = await rep.blob();
      const ouvert = remettreFichier(blob, 'Fiche_Reflexe_Sinea.pdf', preFenetre);
      btn.textContent = ouvert ? 'Fiche ouverte ✓' : 'Fiche téléchargée ✓';
      setTimeout(()=>{ btn.textContent = texte; btn.disabled = false; }, 3500);
    } catch(e){
      if (preFenetre && !preFenetre.closed) preFenetre.close();
      btn.textContent = 'Réessayer le téléchargement';
      btn.disabled = false;
    }
  }

  async function telechargerPortrait(btnId){
    const btn = document.getElementById(btnId || 'portrait-pdf-btn');
    const token = lireToken();
    if ((!token && !emailCourant) || !btn) return;
    const texte = btn.textContent;
    // pré-ouvrir l'onglet AU CLIC sur mobile (un open() après await serait bloqué)
    const preFenetre = estMobile() ? window.open('', '_blank') : null;
    btn.textContent = 'Génération de votre portrait…';
    btn.disabled = true;
    try {
      const rep = await fetch(PDF_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(token ? { token } : { email: emailCourant }) });
      if (!rep.ok) throw new Error('génération indisponible');
      const blob = await rep.blob();
      const ouvert = remettreFichier(blob, 'Portrait_Sinea.pdf', preFenetre);
      btn.textContent = ouvert ? 'Portrait ouvert ✓' : 'Portrait téléchargé ✓';
      setTimeout(()=>{ btn.textContent = texte; btn.disabled = false; }, 3500);
    } catch(e){
      if (preFenetre && !preFenetre.closed) preFenetre.close();
      btn.textContent = 'Réessayer le téléchargement';
      btn.disabled = false;
    }
  }
  let chatHistorique = [];

  const QUESTIONS_SUGGEREES = [
    "Pourquoi je procrastine parfois ?",
    "Comment mieux gérer les conflits ?",
    "Quelle est ma plus grande force au travail ?",
    "Comment me ressourcer après une journée difficile ?",
  ];
  // Questions d'amorce personnalisées selon les dimensions mesurées de la personne
  const SUGG_CTX = {
    stress: { accelerateur: "Comment canaliser mon énergie quand la pression monte ?", methodique: "Pourquoi j'ai besoin de tout restructurer sous pression ?", retrait: "Pourquoi j'ai besoin de recul avant d'agir sous pression ?", appui: "Pourquoi je cherche du soutien quand la pression monte ?" },
    motivation: { accomplissement: "Comment me fixer des objectifs qui me portent vraiment ?", reconnaissance: "Comment rendre mon travail plus visible sans forcer ?", sens: "Comment nourrir mon besoin de sens au quotidien ?", maitrise: "Comment progresser plus vite dans ce qui me passionne ?" },
    conflit: { affrontement: "Comment dire les choses sans braquer les autres ?", mediation: "Comment apaiser un conflit sans m'oublier ?", compromis: "Quand le compromis devient-il un piège pour moi ?", evitement: "Comment oser aborder les sujets qui fâchent ?" },
    changement: { moteur: "Comment embarquer ceux qui freinent face au changement ?", adaptable: "Comment garder mon cap quand tout bouge ?", pragmatique: "Comment trier les changements qui valent le coup ?", ancre: "Comment mieux vivre les changements imposés ?" },
    risque: { audacieux: "Comment sécuriser mes paris sans perdre mon audace ?", calcule: "Comment décider plus vite sans tout recalculer ?", prudent: "Comment oser davantage sans me mettre en danger ?", securitaire: "Comment sortir de ma zone de confort en sécurité ?" },
  };
  function suggestionsPersonnalisees(res, dom) {
    const ctx = res.contextuel || {};
    const liste = [];
    ['stress','motivation','conflit','changement','risque'].forEach((dd) => {
      const q = SUGG_CTX[dd] && SUGG_CTX[dd][ctx[dd]];
      if (q && liste.length < 3) liste.push(q);
    });
    liste.push(`Quelle est ma plus grande force en tant que ${dom.nom} ?`);
    return liste.length > 1 ? liste.slice(0, 4) : QUESTIONS_SUGGEREES;
  }

  // L'intro ne se joue qu'une fois par session de lecture (pas à chaque reprise).
  let introDejaJouee = false;
  // Mode candidat (campagne de recrutement) : restitution allégée à l'essentiel valorisant.
  // On retire les blocs profonds, le mode d'emploi, le chat et les défis ; le portrait,
  // l'alchimie, le Big Five, les pépites et la signature restent : c'est le cadeau du candidat.
  function appliquerModeCandidat(){
    // la signature rareté ("vous êtes 1 sur N") vit dans b3 : on la déplace dans
    // "Vous connaître" avant de retirer le bloc, c'est un des cadeaux du candidat.
    const rare = document.querySelector('#b3 .r-rare');
    const b1 = document.getElementById('b1');
    if (rare && b1) {
      const tag = rare.previousElementSibling && rare.previousElementSibling.classList.contains('r-section-tag')
        ? rare.previousElementSibling : null;
      if (tag) b1.appendChild(tag);
      b1.appendChild(rare);
    }
    ['b-dims', 'b2', 'b3', 'b-spe', 'mode-emploi-bloc'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    // essentiel valorisant : on garde forces et leviers, on retire vigilances et frictions
    document.querySelectorAll('#b1 .swot-v, #b1 .swot-r').forEach((el) => el.remove());
    // toute trace du chat ou des défis hors blocs retirés
    document.querySelectorAll('[id^="chat-"], [class*="chat-coach"], #screen-defis .defi, .r-defis-cta').forEach((el) => {
      const bloc = el.closest('.r-bloc');
      if (bloc) bloc.remove(); else el.remove();
    });
  }

  // Le personnage se découvre en premier : le coach attend le clic, sans voler la révélation.
  function installerCtaDecouverte(dom, res){
    const hero = document.getElementById('r-hero');
    if (!hero || document.getElementById('cta-decouvrir')) return;
    const b = document.createElement('button');
    b.id = 'cta-decouvrir';
    b.className = 'r-hero-go';
    b.type = 'button';
    b.textContent = 'Découvrir mon analyse ↓';
    b.onclick = () => {
      if (res.modeCampagne === 'recrutement') {
        const cible = document.querySelector('.r-toc') || document.getElementById('b0');
        if (cible) cible.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        jouerIntroCoach(dom);
      }
    };
    hero.appendChild(b);

    // Note : l'accueil de Néa ne se déclenche plus tout seul par minuteur (il se lançait
    // par-dessus l'animation de révélation du profil, ce qui gâchait l'effet). La révélation
    // a sa propre séquence (personnage → nom → écran "Me revoici" de Néa). L'intro de la
    // restitution reste disponible via le bouton "Découvrir mon analyse" si besoin.
  }

  function jouerIntroCoach(dom){
    if (introDejaJouee) return;
    introDejaJouee = true;
    const prenom = (window.App && App.getPrenom) ? App.getPrenom() : '';
    // si l'utilisateur a déjà épuisé ses questions (reprise tardive), on n'impose pas l'intro longue
    const ov = document.createElement('div');
    ov.className = 'coach-intro';
    ov.innerHTML = `
      <div class="coach-intro-card">
        <div class="coach-intro-nea"><img class="coach-intro-nea-vid" src="Nea_detoure_full.png.webp" alt="Néa, votre coach" /></div>
        <div class="coach-intro-nea-label">Néa · votre coach</div>
        <div class="coach-intro-step" data-step="1">
          <p class="coach-intro-hi">Bonjour${prenom ? ' ' + echapHtml(prenom) : ''}.</p>
          <p class="coach-intro-line">Je suis Néa, votre coach.</p>
          <button class="coach-intro-go coach-intro-next">Continuer</button>
        </div>
        <div class="coach-intro-step" data-step="2">
          <p class="coach-intro-line">Voici votre portrait, fondé sur vos réponses.<br>Prenez le temps de le lire attentivement.</p>
          <button class="coach-intro-go coach-intro-next">Continuer</button>
        </div>
        <div class="coach-intro-step" data-step="3">
          <p class="coach-intro-line">Et puisque j'ai lu votre portrait, permettez-moi de jouer les génies : je vous réserve <strong>trois vœux</strong>.</p>
          <p class="coach-intro-line">Trois questions sur vous, une fois votre lecture faite. J'y répondrai.</p>
          <p class="coach-intro-hint">Trois, pas un de plus. Choisissez-les bien.</p>
          <button class="coach-intro-go" id="coach-intro-go">Découvrir mon portrait</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('on'));

    const steps = ov.querySelectorAll('.coach-intro-step');
    let i = 0;
    const montrer = (n) => { steps.forEach((s, k) => s.classList.toggle('show', k === n)); if (n === 2) { const c = ov.querySelector('.coach-intro-card'); if (c) c.classList.add('genie'); } };
    montrer(0);
    const fermer = () => {
      ov.classList.remove('on');
      setTimeout(() => ov.remove(), 500);
      const toc = document.querySelector('.r-toc');
      const cible = toc || document.getElementById('b0');
      if (cible) setTimeout(() => cible.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
    };
    // la personne avance à son rythme : un clic passe à l'étape suivante, le dernier clic ouvre le portrait
    const avancer = () => { if (i < 2) { i += 1; montrer(i); } else { fermer(); } };
    ov.addEventListener('click', () => avancer());
    // sécurité : fermeture auto si la personne quitte sans interagir
    setTimeout(() => { if (document.body.contains(ov)) fermer(); }, 90000);
  }

  function initChat(dom, res) {
    chatHistorique = [];
    const win = document.getElementById('chat-window');
    const sugg = document.getElementById('chat-suggestions');
    const input = document.getElementById('chat-input');
    const send = document.getElementById('chat-send');
    if (!win || !input || !send) return;

    // message d'accueil
    win.querySelectorAll('.r-chat-msg').forEach(e => e.remove());
    const prenomChat = (window.App && App.getPrenom) ? App.getPrenom() : '';
    ajouterMessageChat('assistant', `Bonjour${prenomChat ? ' ' + prenomChat : ''}, je suis Néa, votre coach. J'ai lu votre portrait ${dom.nom} en entier. Posez-moi jusqu'à trois questions pour creuser ce qui vous intrigue.`);
    majCompteurChat(3);

    // suggestions cliquables
    if (sugg) {
      sugg.innerHTML = suggestionsPersonnalisees(res, dom).map(q => `<button class="r-chat-sugg">${q}</button>`).join('');
      sugg.querySelectorAll('.r-chat-sugg').forEach(btn => {
        btn.onclick = () => { input.value = btn.textContent; envoyerMessageChat(dom, res); };
      });
    }

    send.onclick = () => envoyerMessageChat(dom, res);
    input.onkeydown = (e) => { if (e.key === 'Enter') envoyerMessageChat(dom, res); };
  }

  function ajouterMessageChat(role, texte) {
    const win = document.getElementById('chat-window');
    if (!win) return null;
    const div = document.createElement('div');
    div.className = 'r-chat-msg r-chat-' + (role === 'assistant' ? 'bot' : 'user');
    div.textContent = texte;
    win.appendChild(div);
    win.scrollTop = win.scrollHeight;
    return div;
  }

  // Met à jour l'affichage "il vous reste N question(s)".
  function majCompteurChat(restant){
    const el = document.getElementById('chat-compteur');
    if (!el) return;
    if (restant > 0) el.textContent = `Il vous reste ${restant} vœu${restant > 1 ? 'x' : ''}.`;
    else el.textContent = 'Vos trois vœux sont exaucés.';
  }
  // Désactive la saisie quand les 3 vœux sont consommés.
  function verrouillerChat(){
    const input = document.getElementById('chat-input');
    const send = document.getElementById('chat-send');
    const sugg = document.getElementById('chat-suggestions');
    if (input) { input.disabled = true; input.placeholder = 'Vos trois vœux sont exaucés'; }
    if (send) send.disabled = true;
    if (sugg) sugg.style.display = 'none';
  }

  function envoyerMessageChat(dom, res) {
    const input = document.getElementById('chat-input');
    const sugg = document.getElementById('chat-suggestions');
    if (!input) return;
    const question = (input.value || '').trim();
    if (!question) return;
    input.value = '';
    if (sugg) sugg.style.display = 'none'; // masquer les suggestions après la première question

    ajouterMessageChat('user', question);
    chatHistorique.push({ role: 'user', content: question });

    // indicateur de saisie
    const loader = ajouterMessageChat('assistant', '...');
    if (loader) loader.classList.add('r-chat-loading');

    fetch(CHAT_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        archetype: dom.nom, famille: dom.famille, bigFive: res.scoresBigFive,
        contextuel: res.contextuel || {}, contextuelPlus: res.contextuelPlus || {},
        question, historique: chatHistorique,
        plan: (window.App && App.planPourNea) ? App.planPourNea() : undefined,
        email: emailCourant || undefined, token: lireToken() || undefined,
      }),
    })
      .then(r => r.json())
      .then(data => {
        if (loader) loader.remove();
        if (data && data.limite) {
          // quota de 3 questions atteint
          ajouterMessageChat('assistant', data.message || "Vous avez utilisé vos trois questions.");
          majCompteurChat(0);
          verrouillerChat();
        } else if (data && data.ok && data.reponse) {
          ajouterMessageChat('assistant', data.reponse);
          chatHistorique.push({ role: 'assistant', content: data.reponse });
          if (typeof data.restant === 'number') {
            majCompteurChat(data.restant);
            if (data.restant <= 0) verrouillerChat();
          }
        } else {
          ajouterMessageChat('assistant', "Je ne peux pas répondre pour le moment. Réessayez dans un instant.");
        }
      })
      .catch(() => {
        if (loader) loader.remove();
        ajouterMessageChat('assistant', "La connexion a échoué. Réessayez dans un instant.");
      });
  }

  function validItem(type, i, txt){
    validLabels[`${type}_${i}`]=txt;
    return `<div class="r-validable" id="v-${type}-${i}" role="checkbox" aria-checked="false" tabindex="0" onclick="Result.toggleValid('${type}',${i})" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();Result.toggleValid('${type}',${i});}"><div class="r-val-check">✓</div><p>${txt}</p></div>`;
  }
  // Forces situationnelles : formulées depuis les registres et le pilotage de la personne
  const FORCES_SITU = {
    stress: { accelerateur: 'Monter en intensité quand la pression arrive', methodique: 'Garder une méthode claire sous pression', retrait: 'Prendre du recul pour analyser avant d\'agir', appui: 'Être un point d\'appui pour les autres sous pression' },
    motivation: { accomplissement: 'Aller au bout de ce que vous commencez', reconnaissance: 'Tirer le meilleur de vous quand votre travail est vu', sens: 'Vous engager à fond quand le projet a du sens', maitrise: 'Creuser un sujet jusqu\'à le maîtriser vraiment' },
    risque: { audacieux: 'Oser quand les autres hésitent', calcule: 'Évaluer finement avant de vous engager', prudent: 'Sécuriser ce qui doit l\'être', securitaire: 'Protéger le collectif des paris hasardeux' },
    changement: { moteur: 'Impulser le changement autour de vous', adaptable: 'Vous ajuster vite quand tout bouge', pragmatique: 'Trier ce qui mérite de changer de ce qui marche', ancre: 'Rester un repère stable quand tout bouge' },
    conflit: { affrontement: 'Nommer les désaccords sans détour', mediation: 'Apaiser et trouver le terrain d\'entente', compromis: 'Construire des solutions acceptables par tous', evitement: 'Choisir vos combats avec discernement' },
    energie: { sprinteur: 'Délivrer fort sur des séquences intenses', endurant: 'Tenir la distance sur les projets longs', cyclique: 'Alterner intensité et récupération avec justesse', deepworker: 'Produire en profondeur, loin du bruit' },
    collaboration: { autonome: 'Piloter votre périmètre en toute autonomie', cooperatif: 'Faire grandir les idées par l\'échange', interdependant: 'Connecter votre travail à celui des autres', federateur: 'Animer et entraîner le collectif' },
  };
  function forcesSituationnelles(res){
    const out=[];
    const ctx=Object.assign({}, res.contextuel||{}, res.contextuelPlus||{});
    Object.entries(FORCES_SITU).forEach(([dim,map])=>{
      const choisi=ctx[dim];
      if(choisi && map[choisi]) out.push(map[choisi]);
    });
    return out.slice(0,5); // au plus 5 propositions personnalisées en plus des forces d'archétype
  }
  const validLabels={};
  function toggleValid(type,i){
    const key=`${type}_${i}`; validations[key]=!validations[key];
    const el=document.getElementById(`v-${type}-${i}`);
    el.classList.toggle('sel',validations[key]);
    el.setAttribute('aria-checked', validations[key] ? 'true' : 'false');
    selValidated = false;
    sauvegarderInteractions();
    majBarreSelection();
  }

  // Barre récapitulative : montre en temps réel ce qui est retenu pour le plan d'action.
  // Étape 1 : on coche (explication claire). Étape 2 : on valide ses choix (enregistrement,
  // sans changement de page). Étape 3 : accès au plan, qui reste un choix explicite.
  let selValidated = false;
  let selbarScrollBound = false;
  function setupSelbarScrollHide(){
    if (selbarScrollBound) return;
    selbarScrollBound = true;
    let t;
    window.addEventListener('scroll', function(){
      const b = document.getElementById('r-selbar');
      if (!b || !b.classList.contains('on')) return;
      b.classList.add('r-selbar-hide');           // se retire pendant qu'on fait défiler
      clearTimeout(t);
      t = setTimeout(function(){ b.classList.remove('r-selbar-hide'); }, 650); // revient une fois posé
    }, { passive: true });
  }
  function majBarreSelection(){
    const nbForces = Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]).length;
    const nbVig = Object.keys(validations).filter(k => k.startsWith('vigilance_') && validations[k]).length;
    const nbLeviers = Object.keys(validations).filter(k => k.startsWith('levier_') && validations[k]).length;
    const total = nbForces + nbVig + nbLeviers;
    let barre = document.getElementById('r-selbar');
    if (total === 0) { if (barre) barre.classList.remove('on'); return; }
    if (!barre) {
      barre = document.createElement('div');
      barre.id = 'r-selbar';
      barre.className = 'r-selbar';
      document.body.appendChild(barre);
    }
    const parts = [];
    if (nbForces) parts.push(nbForces + (nbForces > 1 ? ' forces' : ' force'));
    if (nbVig) parts.push(nbVig + (nbVig > 1 ? ' points de vigilance' : ' point de vigilance'));
    if (nbLeviers) parts.push(nbLeviers + (nbLeviers > 1 ? ' leviers' : ' levier'));
    const recap = parts.join(' · ');
    const mod = (RES && RES.diagType && RES.diagType !== 'classic') ? 'spe' : 'socle';
    if (selValidated) {
      barre.innerHTML =
        '<div class="r-selbar-in">' +
          '<div class="r-selbar-hint">Vous retrouverez votre plan à tout moment dans votre espace.</div>' +
          '<div class="r-selbar-row">' +
            '<div class="r-selbar-txt r-selbar-ok">✓ Vos choix sont enregistrés</div>' +
            '<button class="r-selbar-btn" id="r-selbar-voir">Voir mon plan d\'action →</button>' +
          '</div>' +
        '</div>';
      const voir = document.getElementById('r-selbar-voir');
      if (voir) voir.onclick = () => { if (window.App && App.ouvrirPlanDepuisResto) App.ouvrirPlanDepuisResto(mod); };
    } else {
      barre.innerHTML =
        '<div class="r-selbar-in">' +
          '<div class="r-selbar-hint">Cochez les forces, les points à travailler et les leviers à explorer que vous voulez retrouver dans votre plan, puis validez.</div>' +
          '<div class="r-selbar-row">' +
            '<div class="r-selbar-txt"><span class="r-selbar-count" id="r-selbar-count">' + recap + '</span><span class="r-selbar-lab">pour votre plan d\'action</span></div>' +
            '<button class="r-selbar-btn" id="r-selbar-btn">Valider mes choix</button>' +
          '</div>' +
        '</div>';
      const btn = document.getElementById('r-selbar-btn');
      if (btn) btn.onclick = () => {
        if (typeof sauvegarderInteractionsImmediat === 'function') { try { sauvegarderInteractionsImmediat(); } catch(e){} }
        selValidated = true;
        majBarreSelection();
      };
    }
    barre.classList.add('on');
    setupSelbarScrollHide();
  }
  function saveOpen(q,v){ openAnswers[q]=v; sauvegarderInteractions(); }

  // Collecte les choix de l'utilisateur (forces validées, vigilances, réponses ouvertes, pistes) et les envoie
  let interTimer = null;
  // ============================================================
  // QUESTION DE CLARIFICATION (la question sur mesure, en cas de doute)
  //   Deux déclencheurs : résultat serré entre les 2 archétypes, ou fiabilité 70-85 %.
  //   La réponse précise le portrait. Elle ne remonte jamais le score de fiabilité.
  //   Sur un cas serré, elle peut faire pencher la nuance, de façon transparente.
  // ============================================================
  const CLARIF_URL = API_BASE + "/question_clarification";
  let clarif = null; // { cas, question, reponse, archetype1, archetype2 }

  function detecterDoute(res){
    const f = res.fiabilite || {};
    const cl = res.classement || [];
    // Cas 1 : deux premiers archétypes au coude-à-coude (quasi ex aequo).
    // Seuil calibré pour le dosage 75/25 : les scores étant plus resserrés qu'avant
    // (l'affinité Big Five domine), un écart de 1.5 point traduit déjà une vraie
    // proximité. Au-delà, la dominante est suffisamment nette.
    if (cl.length >= 2 && typeof res.ecartDominant === 'number' && res.ecartDominant < 1.5 && (f.score === undefined || f.score >= 60)) {
      return { cas: 'serre', archetype1: cl[0].nom, archetype2: cl[1].nom };
    }
    // Cas 2 : réponses très nuancées sur un trait (v144 : lu dans la nuance, plus dans le score)
    if (f.nuance && f.nuance.niveau === 'très nuancée' && f.traitTension && f.statut !== 'non_exploitable') {
      return { cas: 'fiabilite', archetype1: (res.dominante || {}).nom || '', traitTension: f.traitTension || null };
    }
    return null;
  }

  async function preparerClarification(res){
    const doute = detecterDoute(res);
    if (!doute) return;
    try {
      const rep = await fetch(CLARIF_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cas: doute.cas, archetype1: doute.archetype1, archetype2: doute.archetype2 || null,
          famille: (res.dominante || {}).famille || '', bigFive: res.scoresBigFive || null,
          traitTension: doute.traitTension || null
        })
      });
      if (!rep.ok) return; // en silence : la restitution reste complète sans la question
      const data = await rep.json();
      if (!data.question) return;
      clarif = Object.assign({}, doute, { question: data.question, reponse: '' });
      injecterClarification();
    } catch (e) { /* dégradé gracieux : pas de question, rien de cassé */ }
  }

  function injecterClarification(){
    if (!clarif) return;
    const ancre = document.getElementById('b1') || document.getElementById('r-body');
    if (!ancre || document.getElementById('clarif-bloc')) return;
    const intro = clarif.cas === 'serre'
      ? "Deux profils vous correspondent de très près. Une précision pour affiner lequel vous ressemble le plus au quotidien."
      : "Une dernière question pour préciser votre portrait, là où vos réponses méritent une nuance.";
    const bloc = document.createElement('div');
    bloc.className = 'r-bloc';
    bloc.id = 'clarif-bloc';
    bloc.innerHTML =
      '<div class="r-bloc-head"><span class="r-bloc-tag">Pour affiner</span><h2>Une question sur mesure</h2></div>'
      + '<p class="fk-but">Vos r\u00e9ponses h\u00e9sitent entre deux lectures sur un point pr\u00e9cis de votre profil. Votre r\u00e9ponse tranche, et le portrait s\u2019affine en cons\u00e9quence.</p>'
      + '<p class="clarif-intro">' + intro + '</p>'
      + '<div class="r-open">'
      + '<label class="r-open-q">' + clarif.question + '</label>'
      + '<textarea class="r-open-input" id="clarif-input" rows="3" aria-label="Votre réponse, optionnelle" placeholder="Votre réponse (optionnelle)..."></textarea>'
      + '<button type="button" class="clarif-go" id="clarif-go">Valider ma précision</button>'
      + '</div>'
      + '<div id="clarif-retour"></div>';
    ancre.parentNode.insertBefore(bloc, ancre.nextSibling);
    document.getElementById('clarif-go').onclick = validerClarification;
  }

  function validerClarification(){
    const input = document.getElementById('clarif-input');
    const btn = document.getElementById('clarif-go');
    if (!input || !clarif) return;
    const txt = (input.value || '').trim();
    clarif.reponse = txt;
    profilPrecise = true;
    sauvegarderInteractions();

    // miroir transparent : on renvoie sa réponse, et sur un cas serré on nomme la nuance
    const retour = document.getElementById('clarif-retour');
    let msg = '';
    if (txt){
      msg = '<div class="clarif-merci"><span class="clarif-merci-lab">Votre précision est prise en compte</span>'
        + '<p class="clarif-merci-txt">' + echapHtml(txt) + '</p>';
      if (clarif.cas === 'serre'){
        msg += '<p class="clarif-nuance">Vos deux profils proches, <strong>' + echapHtml(clarif.archetype1) + '</strong> et <strong>' + echapHtml(clarif.archetype2) + "</strong>, vous décrivent tous les deux. Votre réponse éclaire la nuance entre eux : la décision finale vous appartient, et c'est vous qui savez lequel vous ressemble le plus aujourd'hui.</p>";
      }
      msg += '</div>';
    } else {
      msg = '<p class="clarif-skip-msg">Pas de souci, votre portrait reste complet tel quel.</p>';
    }
    if (retour) retour.innerHTML = msg;
    if (input) input.disabled = true;
    if (btn){ btn.disabled = true; btn.textContent = 'Précision enregistrée ✓'; }

    // rafraîchir le badge de fiabilité pour afficher « Profil précisé »
    const carteFiab = document.querySelector('.r-fiab');
    if (carteFiab && RES){
      const wrap = document.createElement('div');
      wrap.innerHTML = badgeFiabilite(RES);
      const neuf = wrap.firstElementChild;
      if (neuf) carteFiab.replaceWith(neuf);
    }
  }

  // Révélation douce des blocs au défilement. Respecte la préférence de
  // mouvement réduit, et sans script les blocs restent pleinement visibles.
  function initRevelationBlocs(){
    try {
      if (!('IntersectionObserver' in window)) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cibles = document.querySelectorAll('#screen-result .r-bloc, #screen-result .spe-chap');
      if (!cibles.length) return;
      const obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('rv-in'); obs.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      cibles.forEach(function (el) { el.classList.add('rv'); obs.observe(el); });
    } catch (e) { console.warn("[Sinéa]", e); }
  }

  function echapHtml(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

  // ============================================================
  // QUESTIONS OUVERTES EN RESTITUTION (au pic de motivation) + MIROIR
  //   Posées juste après la révélation de l'archétype, avant le détail.
  //   Réaffichées ensuite en écho : la projective près des forces, l'intention en clôture.
  // ============================================================
  function installerQuestionsRestitution(res){
    // Les questions de CONTEXTE sont désormais posées AVANT le bilan (elles nourrissent le portrait).
    // Ici on ne pose plus que la question de PROJECTION, à la fin, qui nourrit les défis SeedUp.
    const qo = (SINEA_DATA.questions_ouvertes && SINEA_DATA.questions_ouvertes.fin_seedup) || null;
    if (!qo || !qo.questions || !qo.questions.length) return;
    if (document.getElementById('qr-' + qo.questions[0].id)) return; // déjà posée

    // ancre : la fin du parcours (juste avant les défis / le dernier bloc)
    const ancre = document.getElementById('b3') || document.getElementById('b-fin') || document.getElementById('b-defis');
    if (!ancre || !ancre.parentNode) return;

    qo.questions.forEach(function(q, idx){
      const bloc = document.createElement('div');
      bloc.className = 'r-bloc r-open-bloc';
      bloc.id = 'qr-' + q.id;
      const intro = (idx === 0 && qo.intro) ? '<p class="clarif-intro">' + qo.intro + '</p>' : '';
      bloc.innerHTML =
        '<div class="r-bloc-head"><span class="r-bloc-tag">Vos mots</span><h2>Pour aller vers l\'action</h2></div>' +
        intro +
        '<div class="r-open">' +
          '<label class="r-open-q" for="qr-' + q.id + '">' + q.question + '</label>' +
          '<textarea class="r-open-input qr-input" id="qr-' + q.id + '" data-q="' + q.id + '" rows="3" placeholder="' + (q.placeholder || '') + '">' + echapHtml(openAnswers[q.id] || '') + '</textarea>' +
        '</div>';
      ancre.parentNode.insertBefore(bloc, ancre);
    });

    // sauvegarde au fil de la frappe (alimente les défis SeedUp)
    document.querySelectorAll('.qr-input').forEach(function(t){
      if (t._lie) return; t._lie = true;
      t.addEventListener('input', function(){ openAnswers[t.getAttribute('data-q')] = t.value; sauvegarderInteractions(); });
    });
  }

  // Le miroir : réafficher les réponses de la personne aux endroits qui résonnent.
  function poserMiroirs(){
    // projective (q1) : en écho près des forces, dans le bloc "vous connaître"
    // q1 vient des réponses avant le bilan : on la lit depuis reponsesOuvertes en priorité
    // (le openAnswers local ne contient que les réponses saisies dans la restitution).
    const q1 = (((RES && RES.reponsesOuvertes && RES.reponsesOuvertes.q1) || openAnswers.q1 || '')).trim();
    const cibleQ1 = document.getElementById('b1');
    if (q1 && cibleQ1 && !document.getElementById('miroir-q1')){
      const m = document.createElement('div');
      m.id = 'miroir-q1';
      m.className = 'r-miroir';
      m.innerHTML = '<span class="r-miroir-lab">Vos mots, au moment où vous vous sentez vous-même</span><p class="r-miroir-txt">' + echapHtml(q1) + '</p><p class="r-miroir-note">Gardez cette image en tête en lisant vos forces : voilà votre nature à l\'œuvre.</p>';
      cibleQ1.insertBefore(m, cibleQ1.firstChild ? cibleQ1.firstChild.nextSibling : null);
    }
    // intention : en clôture, tout en bas de la restitution
    const intention = ((RES && RES.reponsesOuvertes && RES.reponsesOuvertes.intention) || openAnswers.intention || '').trim();
    if (intention && !document.getElementById('miroir-intention')){
      const body = document.getElementById('r-body');
      if (body){
        const m = document.createElement('div');
        m.id = 'miroir-intention';
        m.className = 'r-cloture';
        m.innerHTML = '<div class="r-cloture-in"><span class="r-cloture-lab">Au début, vous attendiez ceci</span><p class="r-cloture-txt">' + echapHtml(intention) + '</p><p class="r-cloture-note">Nous espérons que votre portrait y a répondu, et vous a ouvert quelques pistes nouvelles.</p></div>';
        body.appendChild(m);
      }
    }
  }

  function sauvegarderInteractions(){
    if (!window.App || !App.envoyerInteractions) return;
    if (interTimer) clearTimeout(interTimer);
    interTimer = setTimeout(() => {
      const inter = {
        forces_validees: Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]),
        forces_libelles: Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
        vigilances_validees: Object.keys(validations).filter(k => k.startsWith('vigilance_') && validations[k]),
        vigilances_libelles: Object.keys(validations).filter(k => k.startsWith('vigilance_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
        leviers_valides: Object.keys(validations).filter(k => k.startsWith('levier_') && validations[k]),
        leviers_libelles: Object.keys(validations).filter(k => k.startsWith('levier_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
        moteur_valide: !!validations['moteur_0'],
        reponses_ouvertes: Object.assign({}, openAnswers),
        pistes_choisies: Array.from(selectedActions),
        pistes_libelles: Array.from(selectedActions).map(i => actionLibelles[i] || '').filter(Boolean),
        cout_portrait: coutPortrait,
        defis_proposes: (Array.isArray(defisGeneres) && defisGeneres.length) ? defisGeneres.map(function(d){ return { titre: d.titre || '', defi: d.defi || d.description || '', duree: d.duree || null, niveau: d.niveau || null }; }) : undefined,
        avis: Object.assign({}, avis),
        auto_perception: (RES && RES.speDims) ? Object.keys(parisSpe).filter(a => parisSpe[a] && parisSpe[a] !== '_skip' && SPE_DIM_LABELS[a]).map(a => ({
          axe: a,
          titre: SPE_DIM_LABELS[a].titre,
          pari: SPE_DIM_LABELS[a].profils[parisSpe[a]] || parisSpe[a],
          mesure: SPE_DIM_LABELS[a].profils[RES.speDims[a]] || RES.speDims[a] || '',
          accord: parisSpe[a] === RES.speDims[a]
        })) : [],
        diagType: RES ? RES.diagType : 'classic',
        clarification: clarif && clarif.reponse ? {
          cas: clarif.cas,
          question: clarif.question,
          reponse: clarif.reponse,
          archetype1: clarif.archetype1 || '',
          archetype2: clarif.archetype2 || ''
        } : null,
      };
      App.envoyerInteractions(inter);
    }, 1500);
  }
  // Construit l'objet interactions à l'instant T (sans délai) et l'envoie tout de suite.
  // Utilisé avant d'ouvrir le plan d'action, pour garantir que les dernières cases
  // cochées sont bien parties au serveur (sinon le plan se charge avant la sauvegarde).
  function sauvegarderInteractionsImmediat(){
    if (!window.App || !App.envoyerInteractions) return;
    if (interTimer) { clearTimeout(interTimer); interTimer = null; }
    const inter = {
      forces_validees: Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]),
      forces_libelles: Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
      vigilances_validees: Object.keys(validations).filter(k => k.startsWith('vigilance_') && validations[k]),
      vigilances_libelles: Object.keys(validations).filter(k => k.startsWith('vigilance_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
      leviers_valides: Object.keys(validations).filter(k => k.startsWith('levier_') && validations[k]),
      leviers_libelles: Object.keys(validations).filter(k => k.startsWith('levier_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
      moteur_valide: !!validations['moteur_0'],
      reponses_ouvertes: Object.assign({}, openAnswers),
      pistes_choisies: Array.from(selectedActions),
      pistes_libelles: Array.from(selectedActions).map(i => actionLibelles[i] || '').filter(Boolean),
      cout_portrait: coutPortrait,
      defis_proposes: (Array.isArray(defisGeneres) && defisGeneres.length) ? defisGeneres.map(function(d){ return { titre: d.titre || '', defi: d.defi || d.description || '', duree: d.duree || null, niveau: d.niveau || null }; }) : undefined,
      avis: Object.assign({}, avis),
      diagType: RES ? RES.diagType : 'classic',
    };
    App.envoyerInteractions(inter);
  }
  function toggleAction(i){
    const el=document.getElementById('act-'+i);
    el.classList.toggle('sel');
    const p = el && el.querySelector('p');
    if (p) actionLibelles[i] = p.textContent.trim().slice(0, 140);
    if(selectedActions.has(i))selectedActions.delete(i);else selectedActions.add(i);
    sauvegarderInteractions();
  }

  // Comparaisons amusantes calibrées sur la rareté (1 sur N).
  // Chaque palier propose plusieurs images : on en choisit une de façon stable
  // (déterministe selon le profil, pour ne pas changer à chaque rafraîchissement).
  const STATS_RARETE = [
    { max: 20, images: [
      "Le saviez-vous ? Environ 1 personne sur 10 est gauchère (source : Statista). Votre profil joue dans le même ordre de rareté.",
      "Pour situer : à peu près 1 personne sur 25 a les yeux bleus hors d'Europe. Une singularité du même genre que la vôtre.",
      "Repère chiffré : près d'1 personne sur 13 est daltonienne chez les hommes. Votre profil est une exception comparable." ] },
    { max: 80, images: [
      "Le saviez-vous ? Seulement 1 personne sur 50 a les yeux verts, la couleur la plus rare au monde (source : Wikipédia). Votre profil tutoie cette rareté.",
      "Pour situer : environ 1 personne sur 100 a les yeux gris. Vous êtes dans cette catégorie des profils peu communs.",
      "Repère chiffré : à peu près 1 chat domestique sur 3 000 est roux et femelle. La nature aime ces exceptions, vous en êtes une." ] },
    { max: 300, images: [
      "Le saviez-vous ? La rousseur naturelle concerne 1 personne sur 50 à sur 100 dans le monde. Votre profil est encore un cran au-dessus.",
      "Pour situer : être ambidextre vrai concerne environ 1 personne sur 100. Votre rareté dépasse même la sienne.",
      "Repère chiffré : naître avec une fossette au menton touche moins d'1 personne sur 5, mais votre combinaison est bien plus rare encore." ] },
    { max: 2000, images: [
      "Le saviez-vous ? Naître un 29 février arrive 1 fois sur 1 461 (probabilité mathématique). Votre profil est à peu près aussi inattendu.",
      "Pour situer : l'hétérochromie, ces yeux de deux couleurs, concerne moins d'1 personne sur 1 000. Vous partagez ce niveau de singularité.",
      "Repère chiffré : un trèfle à quatre feuilles, c'est 1 sur 5 000 (étude Share the Luck, 5,7 millions de trèfles analysés). Vous en approchez la rareté." ] },
    { max: Infinity, images: [
      "Le saviez-vous ? Un trèfle à quatre feuilles, c'est déjà 1 sur 5 000 (étude Share the Luck). Votre profil va encore au-delà.",
      "Pour situer : réussir un trou en un au golf, c'est environ 1 sur 12 500 pour un amateur (source : National Hole-in-One Registry). Votre rareté dépasse ce coup de maître.",
      "Repère chiffré : pêcher un homard bleu, c'est environ 1 sur 2 millions (estimation des biologistes marins). Une vraie pièce de collection, comme vous." ] },
  ];
  function statRarete(surN, graine){
    const palier = STATS_RARETE.find(p => surN <= p.max) || STATS_RARETE[STATS_RARETE.length - 1];
    const i = Math.abs(graine) % palier.images.length;
    return palier.images[i];
  }
  // graine stable : longueur cumulée des noms (ne bouge pas d'un chargement à l'autre)
  function graineProfil(res){
    const a = (res.dominante && res.dominante.nom) || '';
    const b = (res.secondaires && res.secondaires[0] && res.secondaires[0].nom) || '';
    let g = 0; for (const c of (a + b)) g += c.charCodeAt(0); return g;
  }

  // Phrase signature : la rareté en "1 sur N" + une stat amusante qui change selon le palier
  function phraseSignature(res, rar){
    const dom = res.dominante;
    const sec = (res.secondaires && res.secondaires[0]) ? res.secondaires[0] : null;
    if (rar && rar.surN) {
      const stat = statRarete(rar.surN, graineProfil(res));
      const qui = (sec && rar.combi)
        ? `Votre duo ${dom.nom} et ${sec.nom}`
        : `Votre profil ${dom.nom}`;
      return `${qui} se rencontre chez environ 1 personne sur ${rar.surN.toLocaleString('fr-FR')}. ${stat}`;
    }
    // repli si la rareté n'est pas calculable
    if (sec && rar && rar.combi) {
      return `Votre duo ${dom.nom} et ${sec.nom} dessine une signature peu commune.`;
    }
    return `Votre profil ${dom.nom} dessine une signature peu commune.`;
  }

  // Backend IA (Vercel) : génère toutes les sections du portrait en parallèle.
  const BACKEND_URL = API_BASE + "/generer";

  // v141 : pourcentage au format français, virgule décimale et espace insécable
  function fmtPct(p){
    return String(p).replace('.', ',') + '\u00a0%';
  }
  // Convertit le gras markdown **texte** en <strong>
  function mdInline(t){
    return String(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  // Met en forme un contenu IA : sous-titres en gras détachés, paragraphes aérés
  function paras(t){
    const blocs = String(t).split("\n").filter(p => p.trim());
    let out = "";
    for (const bloc of blocs){
      const m = mdInline(bloc.trim());
      // Si le bloc est entièrement un sous-titre en gras, le styler comme sous-titre
      if (m.startsWith('<strong>') && m.endsWith('</strong>') && (m.match(/<strong>/g) || []).length === 1){
        const inner = m.replace('<strong>','').replace('</strong>','');
        out += `<p class="r-ia-subtitle">${inner}</p>`;
      } else {
        out += `<p>${m}</p>`;
      }
    }
    return out;
  }

  // Appelle le backend UNE fois : il génère toutes les sections en parallèle côté serveur.
  async function callWorker(res){
    const payload = {
      profil: {
        dominante: res.dominante.nom,
        famille: res.dominante.famille,
        secondaires: res.secondaires.map(s=>s.nom),
        blend: res.blend || {},
        bigFive: res.scoresBigFive
      },
      tensions: res.tensions || [],
      reponses_ouvertes: Object.assign({}, res.reponsesOuvertes || {}, openAnswers),
      forces_validees: Object.keys(validations).filter(k => k.startsWith('force_') && validations[k]).map(k => validLabels[k]).filter(Boolean),
      naturel_adapte: (res.naturelAdapte ? { naturel: res.naturelAdapte.naturel, adapte: res.naturelAdapte.adapte, ecarts: res.naturelAdapte.ecarts } : {}),
      cout_adaptation: (res.naturelAdapte ? res.naturelAdapte.cout : 'modéré'),
      // Spé déterminée par le lien (manager / commercial / classic)
      spe: (res.diagType && res.diagType !== 'classic') ? res.diagType : null,
      // Mode recrutement : le back génère la restitution candidat allégée
      mode: res.modeCampagne === 'recrutement' ? 'recrutement' : null,
      style_dominant: res.speStyle || null,
      // Dimensions enrichies calculées par l'app
      contextuel: res.contextuel || {},
      contextuel_plus: res.contextuelPlus || {},
      fiabilite: res.fiabilite || null,
      // Écart de score entre les deux premiers archétypes : pilote la lecture
      // de stabilité côté back (mélange assumé quand le résultat est serré)
      ecart_dominant: (typeof res.ecartDominant === "number") ? res.ecartDominant : null,
      // Réponses extrêmes déclarées : ancrent le portrait dans du vécu concret
      signaux_saillants: res.signauxSaillants || [],
      // Distribution complète des styles métier : l'IA raisonne en répertoire
      spe_style_scores: res.speStyleScores || null,
      spe_dims: res.speDims || {}
    };
    const r = await fetch(BACKEND_URL, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    if(!r.ok) throw new Error("Backend "+r.status);
    const d = await r.json();
    if(!d.ok) throw new Error(d.erreur||"Erreur backend");
    return d.contenu;
  }

  // Affiche une section, avec repli si elle a échoué.
  // Génère le HTML des 4 familles (avec mise en avant de celle de la personne)
  function htmlFamilles(familleActive) {
    const famKey = (familleActive || '').toUpperCase();
    const familles = [
      { key: 'RELATION', nom: 'Relation', essence: 'Ce qui l\'anime : la qualité du lien. Au quotidien : ce sont les personnes vers qui on va quand ça ne va pas, celles qui sentent les tensions, accueillent, réconcilient. Leur attention aux autres soude les équipes. Dans un collectif, elles sont le ciment humain sur lequel tout le reste tient.' },
      { key: 'ACTION', nom: 'Action', essence: 'Ce qui l\'anime : avancer et obtenir des résultats. Au quotidien : ce sont les personnes qui décident vite, lancent le mouvement et n\'ont pas peur de l\'obstacle. Leur énergie débloque les situations enlisées. Dans un collectif, elles sont le moteur qui empêche les choses de stagner.' },
      { key: 'STRUCTURE', nom: 'Structure', essence: 'Ce qui l\'anime : transformer le flou en clarté. Au quotidien : ce sont les personnes qui posent les process, tiennent les délais et repèrent l\'erreur avant qu\'elle coûte. Leur cadre n\'enferme pas, il rassure et fait avancer. Dans un collectif, elles sont le socle sur lequel les autres osent.' },
      { key: 'VISION', nom: 'Vision', essence: 'Ce qui l\'anime : imaginer ce qui n\'existe pas encore. Au quotidien : ce sont les personnes qui voient plus loin, relient les idées et ouvrent des chemins de traverse. Leur regard neuf empêche l\'équipe de tourner en rond. Dans un collectif, elles sont la boussole qui montre l\'horizon.' },
    ];
    return familles.map(f => {
      const c = COULEURS_FAMILLE[f.key] || COULEURS_FAMILLE.VISION;
      const active = f.key === famKey ? ' r-famille-active' : '';
      const badge = f.key === famKey ? '<span class="r-famille-vous">Votre famille</span>' : '';
      return `
        <div class="r-famille-card${active}" style="--fc1:${c.c1};--fc2:${c.c2};">
          <div class="r-famille-pastille" style="background:linear-gradient(135deg, ${c.c1}, ${c.c2});"></div>
          <div class="r-famille-nom">${f.nom}${badge}</div>
          <p class="r-famille-essence">${f.essence}</p>
        </div>`;
    }).join('');
  }

  // Génère le HTML du bloc compatibilités à partir de la famille dominante
  function htmlCompatibilites(famille) {
    const famKey = (famille || '').toUpperCase();
    const c = COMPATIBILITES[famKey];
    if (!c) return '';
    const labelFam = LABELS_FAMILLE[famKey] || '';
    const carte = (data, type) => {
      const fam = COULEURS_FAMILLE[data.fam] || COULEURS_FAMILLE.VISION;
      const badge = type === 'forte' ? 'Synergie naturelle' : (type === 'belle' ? 'Belle complémentarité' : 'Demande de l\'attention');
      return `
        <div class="r-compat-card">
          <div class="r-compat-bar" style="background:linear-gradient(180deg, ${fam.c1}, ${fam.c2});"></div>
          <div class="r-compat-in">
            <div class="r-compat-badge r-compat-${type}">${badge}</div>
            <div class="r-compat-titre">${data.titre}</div>
            <p class="r-compat-txt">${data.txt}</p>
            ${data.conseil ? `<div class="r-compat-conseil"><span class="r-compat-conseil-label">Le conseil</span>${data.conseil}</div>` : ''}
          </div>
        </div>`;
    };
    // rappel de sa famille en intro
    const rappel = labelFam ? `<p class="r-compat-rappel">Vous appartenez à la famille <strong>${labelFam}</strong>. Voici comment vous vous accordez avec chaque profil.</p>` : '';
    return rappel + carte(c.forte, 'forte') + carte(c.belle, 'belle') + carte(c.attention, 'attention');
  }

  // ============================================================
  // LES COMPATIBILITÉS D'ÉQUIPE (par famille, formulées avec nuance)
  // ============================================================
  const LABELS_FAMILLE = { RELATION: 'Relation', ACTION: 'Action', STRUCTURE: 'Structure', VISION: 'Vision' };
  // Comment bien communiquer avec les personnes de SA PROPRE famille
  const MEME_FAMILLE = {
    RELATION: { titre: 'Avec votre propre famille Relation', txt: "Vous partagez le même goût du lien et de l'harmonie. Ensemble, vous créez un climat chaleureux et soudé.", conseil: "Veillez à ce que l'attention aux autres ne fasse pas oublier la décision : nommez clairement qui tranche et quand." },
    ACTION: { titre: 'Avec votre propre famille Action', txt: "Vous partagez la même énergie et le même goût du résultat. Ensemble, vous avancez vite et fort.", conseil: "Accordez-vous des temps de respiration pour éviter la course permanente : planifiez les moments où l'on consolide avant de repartir." },
    STRUCTURE: { titre: 'Avec votre propre famille Structure', txt: "Vous partagez le même sens du cadre et de la fiabilité. Ensemble, vous bâtissez du solide.", conseil: "Laissez de la place à la spontanéité et à l'expérimentation : fixez-vous un espace où tout n'a pas besoin d'être cadré à l'avance." },
    VISION: { titre: 'Avec votre propre famille Vision', txt: "Vous partagez le même goût des idées et des horizons larges. Ensemble, vous imaginez grand.", conseil: "Désignez qui transforme les idées en actions concrètes : sans cela, les belles intentions risquent de rester en l'air." },
  };
  // Pour chaque famille : avec qui la synergie est naturelle, et avec qui la complémentarité demande de l'attention.
  const COMPATIBILITES = {
    RELATION: {
      forte: { fam: 'VISION', titre: 'Avec les profils Vision', txt: "Votre sens du lien donne corps aux idées qu'ils imaginent. Ensemble, vous transformez une vision en aventure collective portée par les gens.", conseil: "Proposez-leur de porter leurs idées auprès de l'équipe, c'est là que votre duo brille." },
      belle: { fam: 'STRUCTURE', titre: 'Avec les profils Structure', txt: "Vous apportez la chaleur humaine, ils apportent le cadre. Cette alliance crée des équipes à la fois solides et soudées.", conseil: "Laissez-leur poser le cadre, et occupez-vous d'embarquer les personnes dedans." },
      attention: { fam: 'ACTION', titre: 'Avec les profils Action', txt: "Leur rythme rapide et votre attention aux personnes se complètent quand vous accordez vos tempos. Posez ensemble le bon équilibre entre vitesse et écoute.", conseil: "Convenez en amont des moments où l'on accélère et de ceux où l'on prend soin du collectif." },
    },
    ACTION: {
      forte: { fam: 'STRUCTURE', titre: 'Avec les profils Structure', txt: "Votre énergie avance, leur rigueur sécurise. Ensemble, vous transformez l'élan en résultats qui tiennent dans la durée.", conseil: "Confiez-leur le suivi et le cadrage, gardez pour vous l'impulsion et la mise en mouvement." },
      belle: { fam: 'VISION', titre: 'Avec les profils Vision', txt: "Ils ouvrent les horizons, vous les atteignez. Cette alliance donne des projets ambitieux qui passent vraiment à l'action.", conseil: "Demandez-leur le cap à 3 ans, puis transformez-le en plan d'action des 3 prochains mois." },
      attention: { fam: 'RELATION', titre: 'Avec les profils Relation', txt: "Votre rythme et leur attention aux personnes se renforcent quand vous accordez vos tempos. Gardez ensemble le lien autant que la cadence.", conseil: "Avant de lancer un sprint, prenez un instant avec eux pour vérifier que l'équipe suit." },
    },
    STRUCTURE: {
      forte: { fam: 'ACTION', titre: 'Avec les profils Action', txt: "Votre cadre canalise leur énergie, leur élan donne vie à vos plans. Ensemble, vous alliez fiabilité et mouvement.", conseil: "Posez le cadre une fois pour toutes, puis laissez-leur la liberté d'avancer dedans." },
      belle: { fam: 'RELATION', titre: 'Avec les profils Relation', txt: "Vous posez la structure, ils tissent le lien. Cette alliance crée des équipes organisées et humaines à la fois.", conseil: "Appuyez-vous sur eux pour faire accepter vos process, ils savent les rendre désirables." },
      attention: { fam: 'VISION', titre: 'Avec les profils Vision', txt: "Leur foisonnement d'idées et votre besoin de cadre se complètent quand vous valorisez l'exploration avant de structurer. Laissez de l'espace à l'idée avant de l'ordonner.", conseil: "Accordez-leur un temps d'idéation libre, puis proposez de structurer ce qui est ressorti." },
    },
    VISION: {
      forte: { fam: 'RELATION', titre: 'Avec les profils Relation', txt: "Vos idées prennent vie grâce à leur talent pour embarquer les gens. Ensemble, vous donnez du sens et de l'âme aux projets.", conseil: "Confiez-leur la diffusion de votre vision, ils la rendront vivante pour toute l'équipe." },
      belle: { fam: 'ACTION', titre: 'Avec les profils Action', txt: "Vous imaginez loin, ils concrétisent vite. Cette alliance transforme les grandes idées en réalisations tangibles.", conseil: "Donnez-leur une idée claire et un premier pas concret, ils feront le reste." },
      attention: { fam: 'STRUCTURE', titre: 'Avec les profils Structure', txt: "Votre créativité et leur sens du cadre se complètent quand vous accueillez la structure comme un appui. Ensemble, donnez forme à l'idée sans l'enfermer.", conseil: "Présentez-leur vos idées comme des pistes à structurer ensemble, pas comme des décisions figées." },
    },
  };

  // ============================================================
  // LA CARTE PARTAGEABLE (image carrée à télécharger pour LinkedIn/Insta)
  // ============================================================
  const COULEURS_FAMILLE = {
    RELATION: { c1: '#F98272', c2: '#F9A876', label: 'Relation' },
    ACTION:   { c1: '#F5A623', c2: '#FAC56E', label: 'Action' },
    STRUCTURE:{ c1: '#3EADFF', c2: '#7CC8FF', label: 'Structure' },
    VISION:   { c1: '#5E59C7', c2: '#8E89E8', label: 'Vision' },
  };
  const PHRASES_CARTE = {
    "tisseuse": "Relier les personnes et faire tenir les liens.",
    "passeur": "Relier les personnes et transmettre ce qui compte.",
    "roc": "Tenir le point d'appui sur lequel on compte.",
    "diplomate": "Accorder les points de vue avec finesse.",
    "ambassadeur": "Porter haut les idées et rassembler.",
    "capitaine": "Donner le cap et entraîner vers le but.",
    "indomptable": "Ouvrir la voie et oser là où d'autres hésitent.",
    "champion": "Entraîner l'équipe vers le résultat.",
    "pionnier": "Explorer et ouvrir des chemins neufs.",
    "resilient": "Rebondir et tenir dans la durée.",
    "architecte": "Construire la structure et la vision d'ensemble.",
    "sentinelle": "Protéger et anticiper ce qui vient.",
    "gardien": "Veiller à la justesse et à la solidité.",
    "orfevre": "Ciseler le détail juste et le travail bien fait.",
    "stratege": "Lire loin et poser les bons coups.",
    "conteur": "Donner du sens et embarquer par le récit.",
    "etincelle": "Allumer les idées et l'énergie créative.",
    "veilleur": "Percevoir les signaux faibles avant les autres.",
    "explorateur": "Repousser les horizons par curiosité.",
    "revelateur": "Faire émerger le potentiel des autres.",
  };

  function genererCarte(archetype, famille, slug, prenom, epithete) {
    // s'assurer que la police est chargée avant de dessiner (sinon police générique sur le PNG)
    const lancer = () => genererCarteRendu(archetype, famille, slug, prenom, epithete);
    if (document.fonts && document.fonts.ready) {
      Promise.all([
        document.fonts.load('800 76px Poppins'),
        document.fonts.load('600 30px Poppins'),
        document.fonts.load('400 34px Poppins'),
        document.fonts.load('700 38px Poppins'),
      ]).then(() => document.fonts.ready).then(lancer).catch(lancer);
    } else {
      lancer();
    }
  }

  function genererCarteRendu(archetype, famille, slug, prenom, epithete) {
    const taille = 1080; // carré HD pour les réseaux
    const canvas = document.createElement('canvas');
    canvas.width = taille; canvas.height = taille;
    const ctx = canvas.getContext('2d');
    const fam = COULEURS_FAMILLE[(famille || '').toUpperCase()] || COULEURS_FAMILLE.VISION;

    // fond dégradé diagonal
    const grad = ctx.createLinearGradient(0, 0, taille, taille);
    grad.addColorStop(0, fam.c1); grad.addColorStop(1, fam.c2);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, taille, taille);

    // halo lumineux central
    const halo = ctx.createRadialGradient(taille/2, taille*0.42, 60, taille/2, taille*0.42, taille*0.6);
    halo.addColorStop(0, 'rgba(255,255,255,0.22)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = halo; ctx.fillRect(0, 0, taille, taille);

    // fonction de dessin du texte (appelée après chargement de l'image)
    const dessinerTexte = () => {
      // logo Sinéa en haut
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '700 38px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillText('SINÉA', taille/2, 92);
      ctx.font = '500 22px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText('PROFIL', taille/2, 124);

      // prénom de la personne (si disponible)
      if (prenom) {
        ctx.font = '600 30px "Bricolage Grotesque", Poppins, Arial, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.fillText(prenom, taille/2, taille*0.6);
      }

      // intitulé : Mon archétype
      ctx.font = '700 25px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
      ctx.fillText('MON ARCHÉTYPE', taille/2, taille*0.658);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

      // nom de l'archétype (grand)
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 76px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillText(archetype, taille/2, taille*0.715);

      // épithète métier (facette unisexe selon le style, si module passé)
      if (epithete) {
        ctx.font = 'italic 600 33px "Bricolage Grotesque", Poppins, Arial, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.fillText(epithete, taille/2, taille*0.76);
      }

      // famille (pastille)
      ctx.font = '600 30px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fillText('Famille ' + fam.label, taille/2, taille*(epithete ? 0.805 : 0.77));

      // phrase signature (avec retour à la ligne automatique)
      const phrase = PHRASES_CARTE[SINEA_DATA.slug(archetype)] || '';
      ctx.font = '400 34px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      const mots = phrase.split(' ');
      let ligne = ''; let y = taille*(epithete ? 0.865 : 0.84); const maxW = taille*0.82; const lh = 46;
      const lignes = [];
      mots.forEach(m => {
        const test = ligne ? ligne + ' ' + m : m;
        if (ctx.measureText(test).width > maxW && ligne) { lignes.push(ligne); ligne = m; }
        else ligne = test;
      });
      if (ligne) lignes.push(ligne);
      lignes.forEach((l, i) => ctx.fillText(l, taille/2, y + i*lh));

      // mention bas
      ctx.font = '500 24px "Bricolage Grotesque", Poppins, Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('sineaformation.fr', taille/2, taille - 48);

      // télécharger
      telechargerCanvas(canvas, archetype);
    };

    // dessiner le personnage (rond, au centre haut) puis le texte
    const dessinerPerso = () => {
      if (slug) {
        const img = new Image();
        img.onload = () => {
          const d = taille*0.34; const cx = taille/2; const cy = taille*0.36;
          ctx.save();
          ctx.beginPath(); ctx.arc(cx, cy, d/2, 0, Math.PI*2); ctx.closePath();
          ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 8; ctx.stroke();
          ctx.clip();
          ctx.drawImage(img, cx - d/2, cy - d/2, d, d);
          ctx.restore();
          dessinerTexte();
        };
        img.onerror = () => {
          // repli : si la variante h/f manque, on tente l'image actuelle, puis le texte
          if (img.src.indexOf('_h.webp') >= 0 || img.src.indexOf('_f.webp') >= 0) { img.onerror = () => dessinerTexte(); img.src = slug + '.webp'; }
          else dessinerTexte();
        };
        img.src = (window.App && App.srcPerso) ? App.srcPerso(slug) : slug + '.webp';
      } else {
        dessinerTexte();
      }
    };

    // motif topographique de la marque, en filigrane (repli silencieux si absent)
    const motif = new Image();
    motif.onload = () => {
      ctx.save();
      ctx.globalAlpha = 0.10;
      const ps = 270;
      for (let x = 0; x < taille; x += ps) { for (let y = 0; y < taille; y += ps) { ctx.drawImage(motif, x, y, ps, ps); } }
      ctx.restore();
      dessinerPerso();
    };
    motif.onerror = () => dessinerPerso();
    motif.src = 'pattern.webp';
  }

  function telechargerCanvas(canvas, archetype) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `Mon-archetype-Sinea-${archetype.replace(/[^a-zA-Z]/g, '')}.png`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const btn = document.getElementById('carte-share-btn');
      if (btn) { const old = btn.textContent; btn.textContent = 'Carte téléchargée'; setTimeout(() => { btn.textContent = old; }, 2200); }
    }, 'image/png');
  }

  function partagerModeEmploi(me, archetype, cible){
    const lignes = [];
    const estManager = cible === 'manager';
    const titre = estManager ? `Mon mode d'emploi pour mon manager · ${archetype}` : `Mon mode d'emploi · ${archetype}`;
    lignes.push(titre);
    lignes.push('');
    if (me.intro) { lignes.push(me.intro); lignes.push(''); }

    if (estManager && me.avec_manager) {
      const mgr = me.avec_manager;
      if (Array.isArray(mgr.ce_dont_jai_besoin)) {
        lignes.push('Ce dont j\'ai besoin de mon manager :');
        mgr.ce_dont_jai_besoin.forEach(x => lignes.push('· ' + x)); lignes.push('');
      }
      if (Array.isArray(mgr.comment_me_motiver)) {
        lignes.push('Comment me motiver et me faire progresser :');
        mgr.comment_me_motiver.forEach(x => lignes.push('· ' + x)); lignes.push('');
      }
      if (mgr.comment_me_faire_un_retour) { lignes.push('Comment me faire un retour : ' + mgr.comment_me_faire_un_retour); lignes.push(''); }
    } else {
      const col = me.avec_collegues || { pour_bien_travailler: me.pour_bien_travailler, ce_qui_me_motive: me.ce_qui_me_motive, ma_communication: me.ma_communication };
      if (Array.isArray(col.pour_bien_travailler)) {
        lignes.push('Pour bien travailler avec moi :');
        col.pour_bien_travailler.forEach(x => lignes.push('· ' + x)); lignes.push('');
      }
      if (Array.isArray(col.ce_qui_me_motive)) {
        lignes.push('Ce qui me motive :');
        col.ce_qui_me_motive.forEach(x => lignes.push('· ' + x)); lignes.push('');
      }
      if (col.ma_communication) { lignes.push('Ma communication : ' + col.ma_communication); lignes.push(''); }
    }
    if (me.en_un_mot) lignes.push(me.en_un_mot);
    lignes.push('');
    lignes.push('Réalisé avec Sinéa Profile');
    const texte = lignes.join('\n');

    const btnId = estManager ? 'mode-emploi-share-mgr' : 'mode-emploi-share-col';
    if (navigator.share) {
      navigator.share({ title: titre, text: texte }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(texte).then(() => {
        const btn = document.getElementById(btnId);
        if (btn) { const old = btn.textContent; btn.textContent = 'Copié, prêt à partager'; setTimeout(() => { btn.textContent = old; }, 2200); }
      }).catch(() => {});
    }
  }
  function poseSection(elId, tag, contenu, fallback){
    const el = document.getElementById(elId);
    if(!el) return;
    if(contenu && typeof contenu === 'string'){
      el.innerHTML = `<div class="r-ia-tag">${tag}</div>` + paras(contenu);
    } else {
      el.innerHTML = `<div class="r-ia-tag">${tag}</div>` + fallback;
    }
  }

  // Angles morts : rend les 3 conseils de coach et les 3 questions a se poser (section JSON)
  function rendreAnglesCoaching(data){
    const el = document.getElementById('ia-angles-coaching');
    if (!el) return;
    if (!data || data._erreur || (!data.conseils && !data.questions)) { el.style.display = 'none'; return; }
    const conseils = Array.isArray(data.conseils) ? data.conseils : [];
    const questions = Array.isArray(data.questions) ? data.questions : [];
    let html = '<div class="r-ia-tag">Pour progresser sur vos angles morts</div>';
    if (conseils.length){
      html += '<div class="r-coach-bloc"><div class="r-coach-titre">Trois conseils de coach</div><ul class="r-coach-liste r-coach-conseils">';
      conseils.forEach(function(c){ html += '<li>' + mdInline(String(c)) + '</li>'; });
      html += '</ul></div>';
    }
    if (questions.length){
      html += '<div class="r-coach-bloc"><div class="r-coach-titre">Trois questions à vous poser</div><ul class="r-coach-liste r-coach-questions">';
      questions.forEach(function(q){ html += '<li>' + mdInline(String(q)) + '</li>'; });
      html += '</ul></div>';
    }
    el.innerHTML = html;
  }

  // Au second passage (module commercial/manager), on oriente directement
  // la personne vers SA nouvelle analyse plutôt que de la laisser en haut du socle.
  function orienterVersModule(res){
    const type = (res.diagType || 'classic').toLowerCase();
    if (type === 'classic') return;
    const bloc = document.getElementById('b-spe');
    if (!bloc) return;
    const libelle = type === 'commercial' ? 'commerciale' : 'managériale';
    // bannière en haut de la restitution
    const hero = document.getElementById('r-hero');
    if (hero && !document.getElementById('r-bandeau-module')) {
      const b = document.createElement('div');
      b.id = 'r-bandeau-module';
      b.className = 'r-bandeau-module';
      b.innerHTML = `<span>Votre analyse ${libelle} est prête.</span><button type="button">La découvrir ↓</button>`;
      b.querySelector('button').onclick = () => bloc.scrollIntoView({ behavior: 'smooth', block: 'start' });
      hero.parentNode.insertBefore(b, hero.nextSibling);
    }
    // La personne découvre d'abord son personnage : le bandeau signale le module, sans forcer le défilement.
  }

  async function generateIA(res){
    initPortraitPdf();
    orienterVersModule(res);
    const dom=res.dominante;
    const dc=contenu(dom.nom);
    const sec=res.secondaires.map(s=>s.nom).join(' et ');
    const situ=dc.en_situation||{};
    try{
      // Si on revoit une analyse sauvegardée : on utilise le contenu figé, sans rappeler l'IA
      const c = res.contenuFige ? res.contenuFige : await callWorker(res);
      if (c && c._usage) coutPortrait = c._usage;
      try { poserEssentiel(res, c); } catch (e) { console.warn("[Sinéa]", e); }
      try { installerBarreLecture(); installerSommaireFlottant(); brancherQ16(); } catch (e) {}
      if (res.contenuFige) setTimeout(() => {
        document.querySelectorAll('#screen-result .r-ia-loading').forEach(el => {
          el.outerHTML = '<p class="r-ia-fige">Cette section ne fait pas partie de cette analyse sauvegardée.</p>';
        });
      }, 600);
      // Sauvegarder l'analyse générée (figée) pour la revoir depuis l'espace perso
      if (!res.contenuFige) {
        try {
          const typeAnalyse = (res.diagType && res.diagType !== 'classic') ? res.diagType : 'socle';
          // on sauvegarde le contenu IA + un profil léger pour pouvoir tout réafficher
          const profilLeger = {
            dominante: res.dominante,
            secondaires: res.secondaires,
            scoresBigFive: res.scoresBigFive,
            radarFamilles: res.radarFamilles,
            blend: res.blend,
            naturelAdapte: res.naturelAdapte,
            contextuel: res.contextuel,
            contextuelPlus: res.contextuelPlus,
            fiabilite: res.fiabilite,
            speStyle: res.speStyle,
            speStyleScores: res.speStyleScores,
            speDims: res.speDims,
            diagType: res.diagType,
          };
          if (window.App && App.sauverAnalyse) App.sauverAnalyse(typeAnalyse, { contenu: c, profil: profilLeger });
        } catch (e) { console.warn("[Sinéa]", e); }
      }
      poseSection('ia-ouverture','Votre portrait', c.ouverture, `<p>${dc.essence||''}</p>`);
      poseSection('ia-alchimie','Lecture croisée', c.alchimie,
        `<p>Votre combinaison de ${dom.nom} et de ${sec} compose une signature singulière.</p>`);
      poseSection('ia-bigfive','Ce que révèle le croisement de vos dimensions', c.temperament,
        `<p>Le croisement de vos dimensions dessine un tempérament cohérent avec votre profil ${dom.nom}.</p>`);
      poseSection('ia-situation','Votre profil en action', c.situation,
        `<p>${situ.reunion||''}</p><p>${situ.pression||''}</p>`);
      poseSection('ia-angles','Vos angles morts', c.angles_relationnels,
        `<p>À force de jouer vos forces, certains aspects de votre impact peuvent vous échapper.</p>`);

      // Naturel vs adapté : analyse détaillée dimension par dimension (texte déjà généré, désormais affiché)
      poseSection('ia-naturel','Naturel et adaptation, dimension par dimension', c.nat_adapte,
        `<p>Votre profil compose en permanence entre votre nature spontanée et les attentes du travail.</p>`);

      // Angles morts : trois conseils de coach et trois questions à se poser
      rendreAnglesCoaching(c.angles_coaching);

      // Les tensions intérieures : configurations de traits analysées par l'IA.
      // Sans tension détectée, le bloc s'efface proprement.
      const zTensions = document.getElementById('ia-tensions');
      if (zTensions) {
        const lt = Array.isArray(c.tensions) ? c.tensions.filter(t => t && t.analyse && !t._erreur) : [];
        if (lt.length) {
          zTensions.innerHTML = lt.map(t =>
            `<div class="r-ia r-tension"><div class="r-ia-tag">${echapHtml(t.titre || 'Tension intérieure')}</div><div class="r-tension-axe">Entre ${echapHtml(t.axe || '')}</div>${paras(t.analyse)}</div>`
          ).join('');
        } else {
          const tagT = zTensions.previousElementSibling;
          if (tagT && tagT.classList.contains('r-section-tag')) tagT.remove();
          zTensions.remove();
        }
      }

      // Le mode d'emploi de moi-même (fiche partageable, 2 parties : collègues + manager)
      const meBloc = document.getElementById('mode-emploi-bloc');
      const meContenu = document.getElementById('mode-emploi-contenu');
      if (meBloc && meContenu && c.mode_emploi && !c.mode_emploi._erreur) {
        const me = c.mode_emploi;
        const liste = (arr) => Array.isArray(arr) ? arr.map(x => `<li>${x}</li>`).join('') : '';
        // compat : ancien format (à la racine) ou nouveau (avec_collegues / avec_manager)
        const col = me.avec_collegues || { pour_bien_travailler: me.pour_bien_travailler, ce_qui_me_motive: me.ce_qui_me_motive, ma_communication: me.ma_communication };
        const mgr = me.avec_manager || null;

        const blocCollegues = `
          <div class="r-me-section">
            <div class="r-me-label">Pour bien travailler avec moi</div>
            <ul class="r-me-list">${liste(col.pour_bien_travailler)}</ul>
          </div>
          ${Array.isArray(col.ce_qui_me_motive) ? `<div class="r-me-section"><div class="r-me-label">Ce qui me motive</div><ul class="r-me-list">${liste(col.ce_qui_me_motive)}</ul></div>` : ''}
          ${col.ma_communication ? `<div class="r-me-section"><div class="r-me-label">Ma communication</div><p class="r-me-comm">${col.ma_communication}</p></div>` : ''}
        `;
        const blocManager = mgr ? `
          <div class="r-me-section">
            <div class="r-me-label">Ce dont j'ai besoin de mon manager</div>
            <ul class="r-me-list">${liste(mgr.ce_dont_jai_besoin)}</ul>
          </div>
          ${Array.isArray(mgr.comment_me_motiver) ? `<div class="r-me-section"><div class="r-me-label">Comment me motiver et me faire progresser</div><ul class="r-me-list">${liste(mgr.comment_me_motiver)}</ul></div>` : ''}
          ${mgr.comment_me_faire_un_retour ? `<div class="r-me-section"><div class="r-me-label">Comment me faire un retour</div><p class="r-me-comm">${mgr.comment_me_faire_un_retour}</p></div>` : ''}
        ` : '';

        meContenu.innerHTML = `
          <div class="r-me-perso">${dom.nom}</div>
          ${me.intro ? `<p class="r-me-intro">${me.intro}</p>` : ''}
          ${mgr ? `<div class="r-me-tabs">
            <button class="r-me-tab active" data-tab="collegues">Avec mes collègues</button>
            <button class="r-me-tab" data-tab="manager">Avec mon manager</button>
          </div>` : ''}
          <div class="r-me-panel" id="r-me-panel-collegues">${blocCollegues}</div>
          ${mgr ? `<div class="r-me-panel" id="r-me-panel-manager" style="display:none;">${blocManager}</div>` : ''}
          ${me.en_un_mot ? `<div class="r-me-mot">${me.en_un_mot}</div>` : ''}
          <div class="r-me-shares">
            <button class="r-me-share" id="mode-emploi-share-col">Partager à mes collègues</button>
            ${mgr ? `<button class="r-me-share r-me-share-2" id="mode-emploi-share-mgr">Partager à mon manager</button>` : ''}
          </div>
        `;
        meBloc.style.display = 'block';

        // onglets
        const tabs = meContenu.querySelectorAll('.r-me-tab');
        tabs.forEach(tab => {
          tab.onclick = () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const which = tab.getAttribute('data-tab');
            const pc = document.getElementById('r-me-panel-collegues');
            const pm = document.getElementById('r-me-panel-manager');
            if (pc) pc.style.display = which === 'collegues' ? 'block' : 'none';
            if (pm) pm.style.display = which === 'manager' ? 'block' : 'none';
          };
        });

        // boutons de partage (collègues + manager)
        const shareCol = document.getElementById('mode-emploi-share-col');
        if (shareCol) shareCol.onclick = () => partagerModeEmploi(me, dom.nom, 'collegues');
        const shareMgr = document.getElementById('mode-emploi-share-mgr');
        if (shareMgr) shareMgr.onclick = () => partagerModeEmploi(me, dom.nom, 'manager');
      }

      // Les 3 dynamiques entre les forces (format JSON : paires)
      const dynEl = document.getElementById('ia-dynamiques');
      if (dynEl) {
        let dyn = c.combo_dynamiques;
        // tolérance : contenu sauvegardé en chaîne JSON (anciennes analyses) → on le parse
        if (typeof dyn === 'string') {
          const propre = dyn.trim().replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
          try { dyn = JSON.parse(propre); } catch (e) { dyn = null; }
        }
        if (dyn && !Array.isArray(dyn) && Array.isArray(dyn.paires)) dyn = dyn.paires;
        if (dyn && Array.isArray(dyn) && dyn.length) {
          dynEl.innerHTML = dyn.map(d => `
            <div class="dyn-card">
              <div class="dyn-paire">${mdInline(String(d.paire || ''))}</div>
              <div class="dyn-titre">${mdInline(String(d.titre || ''))}</div>
              <p class="dyn-desc">${mdInline(String(d.desc || ''))}</p>
            </div>`).join('');
        } else {
          dynEl.innerHTML = `<div class="r-card"><p>Vos trois forces s'équilibrent et se renforcent mutuellement.</p></div>`;
        }
      }

      // Pépites générées par IA (faits vérifiables, calés sur le profil) : remplacent le fallback
      if (c.pepites && typeof c.pepites === 'object') {
        const majPepite = (id, txt) => {
          if (!txt) return;
          const el = document.getElementById(id);
          if (!el) return;
          const cible = el.querySelector('.r-pepite-txt') || el;
          cible.textContent = txt;
        };
        majPepite('pepite-rarete', c.pepites.rarete);
        majPepite('pepite-trait', c.pepites.trait);
        majPepite('pepite-energie', c.pepites.energie);
      }

      // Dimensions profondes (socle)
      poseSection('ia-dim_stress','Sous tension', c.dim_stress, `<p>Votre rapport au stress reflète votre tempérament.</p>`);
      poseSection('ia-dim_motivation','Vos moteurs', c.dim_motivation, `<p>Vos moteurs profonds guident vos choix.</p>`);
      poseSection('ia-dim_risque','Votre boussole', c.dim_risque, `<p>Votre rapport au risque éclaire vos décisions.</p>`);
      poseSection('ia-dim_changement','Face au mouvement', c.dim_changement, `<p>Votre rapport au changement façonne votre adaptabilité.</p>`);
      poseSection('ia-dim_conflit','Dans la friction', c.dim_conflit, `<p>Votre posture face au conflit révèle votre style relationnel.</p>`);
      poseSection('ia-dim_synthese','Le fil conducteur', c.dim_synthese, `<p>La combinaison de vos cinq registres dessine une façon de fonctionner cohérente et reconnaissable.</p>`);
      // Dimensions de pilotage (énergie, collaboration, autorité, reconnaissance)
      if (res.contextuelPlus) {
        const cp = res.contextuelPlus;
        const fb = (dim) => `<p>${(DIM_PLUS_FALLBACK[dim] && DIM_PLUS_FALLBACK[dim][cp[dim]]) || ''}</p>`;
        if (cp.energie) poseSection('ia-dim_energie','Votre tempo', c.dim_energie, fb('energie'));
        if (cp.collaboration) poseSection('ia-dim_collaboration','Avec les autres', c.dim_collaboration, fb('collaboration'));
        if (cp.autorite) poseSection('ia-dim_autorite','Vous et le cadre', c.dim_autorite, fb('autorite'));
        if (cp.reconnaissance) poseSection('ia-dim_reconnaissance','Votre carburant', c.dim_reconnaissance, fb('reconnaissance'));
        poseSection('ia-pilotage_synthese','Votre mode d\'emploi managérial', c.pilotage_synthese, `<p>Réunies, ces quatre dimensions indiquent comment travailler avec vous au quotidien pour que vous donniez le meilleur.</p>`);
      }

      // Bloc spé (manager OU commercial)
      // En repli, chaque dimension affiche la description de la position de la personne (jamais une phrase creuse).
      const fbSpe = (axe, txt) => { const v=(res.speDims||{})[axe]; const t=(SPE_DIM_DESC[axe]||{})[v]; return `<p>${t||txt}</p>`; };
      poseSection('ia-mgmt_croisement','Votre ADN de manager', c.mgmt_croisement, `<p>Votre personnalité nourrit directement votre posture de manager.</p>`);
      poseSection('ia-com_croisement','Votre ADN de commercial', c.com_croisement, `<p>Votre personnalité nourrit directement votre posture commerciale.</p>`);
      // Manager
      poseSection('ia-dim_delegation','Votre délégation', c.dim_delegation, fbSpe('delegation','Votre rapport à la délégation structure votre management.'));
      poseSection('ia-dim_feedback','Votre feedback', c.dim_feedback, fbSpe('feedback','Votre style de feedback influence votre équipe.'));
      poseSection('ia-dim_exigence',"Votre curseur d'exigence", c.dim_exigence, fbSpe('exigence_bienveillance','Votre équilibre exigence et bienveillance définit votre leadership.'));
      poseSection('ia-mgmt_moments_cles','Votre posture en situation', c.mgmt_moments_cles, `<p>Vos moments clés de manager révèlent votre style.</p>`);
      poseSection('ia-mgmt_formulations','Vos mots à vous', c.mgmt_formulations, `<p>Vos formulations personnalisées apparaissent à la génération de votre analyse.</p>`);
      poseSection('ia-mgmt_motivation_equipe','Motiver votre équipe', c.mgmt_motivation_equipe, `<p>Vous motivez votre équipe à votre manière.</p>`);
      poseSection('ia-mgmt_contextes_reussite','Analyse Sinéa', c.mgmt_contextes_reussite, `<p>Certains contextes révèlent le meilleur de votre management.</p>`);
      poseSection('ia-mgmt_synthese_leadership','En synthèse', c.mgmt_synthese_leadership, `<p>Votre signature de leadership est unique.</p>`);
      // Commercial
      poseSection('ia-dim_closing','Votre closing', c.dim_closing, fbSpe('closing','Votre rapport au closing structure votre vente.'));
      poseSection('ia-dim_objection','Face aux objections', c.dim_objection, fbSpe('objection',"Votre posture face à l'objection révèle votre aisance."));
      poseSection('ia-dim_chasseur','Analyse Sinéa', c.dim_chasseur, fbSpe('chasseur_eleveur','Votre tempérament commercial oriente votre approche.'));
      poseSection('ia-com_moments_cles','Votre posture en situation', c.com_moments_cles, `<p>Vos moments clés de vente révèlent votre style.</p>`);
      poseSection('ia-com_formulations','Vos mots à vous', c.com_formulations, `<p>Vos formulations personnalisées apparaissent à la génération de votre analyse.</p>`);
      poseSection('ia-com_relation_client','Analyse Sinéa', c.com_relation_client, `<p>Vous construisez la relation client à votre manière.</p>`);
      poseSection('ia-com_contextes_reussite','Analyse Sinéa', c.com_contextes_reussite, `<p>Certains contextes révèlent le meilleur de votre vente.</p>`);
      poseSection('ia-com_synthese_vendeur','En synthèse', c.com_synthese_vendeur, `<p>Votre signature commerciale est unique.</p>`);

      // Plan de progression dans le bloc métier : angles morts + 3 axes concrets
      const ap = c.mgmt_angles_plan || c.com_angles_plan;
      planSpeCourant = (ap && Array.isArray(ap.plan)) ? ap.plan : null;
      const elPlan = document.getElementById('ia-spe_plan');
      if (elPlan){
        if (ap && (ap.angles || (Array.isArray(ap.plan) && ap.plan.length))){
          let ph = `<div class="r-ia-tag">Votre plan de progression</div>`;
          if (ap.angles) ph += `<p class="spe-angles">${mdInline(String(ap.angles))}</p>`;
          if (Array.isArray(ap.plan)) ph += ap.plan.map((a,i)=>`<div class="spe-plan-card"><span class="spe-plan-num">Axe ${i+1}</span><div class="spe-plan-titre">${a.titre||''}</div><p class="spe-plan-desc">${a.desc||''}</p></div>`).join('');
          elPlan.innerHTML = ph;
        } else {
          elPlan.innerHTML = `<div class="r-ia-tag">Votre plan de progression</div><p>Vos axes de progression personnalisés apparaissent à la génération de votre analyse.</p>`;
        }
      }

      // Actions (depuis le plan de la spé si présent, sinon leviers)
      const plan = (c.mgmt_angles_plan && c.mgmt_angles_plan.plan) || (c.com_angles_plan && c.com_angles_plan.plan);
      if(plan && Array.isArray(plan)){
        document.getElementById('ia-actions').innerHTML=`<div class="r-ia-tag">L'IA propose, vous choisissez</div>
          <p class="r-hint" style="margin-top:0">Sélectionnez les pistes à développer.</p><div class="r-actions-grid">`+
          plan.map((a,i)=>`<div class="r-action" id="act-${i}" onclick="Result.toggleAction(${i})"><div class="r-action-check">✓</div><p>${a.titre}. ${a.desc}</p></div>`).join('')+`</div>`;
      } else { posefallbackActions(dc); }
    }catch(e){
      // Repli complet : tout le contenu d'exemple s'affiche
      poseSection('ia-ouverture','Votre portrait', null, `<p>${dc.essence||''}</p>`);
      poseSection('ia-alchimie','Lecture croisée', null, `<p>Votre combinaison de ${dom.nom} et de ${sec} compose une signature singulière.</p>`);
      poseSection('ia-bigfive','Votre tempérament', null, `<p>Le croisement de vos dimensions dessine un tempérament cohérent avec votre profil.</p>`);
      poseSection('ia-situation','Votre profil en action', null, `<p>${situ.reunion||''}</p><p>${situ.pression||''}</p>`);
      poseSection('ia-angles','Vos angles morts', null, `<p>À force de jouer vos forces, certains aspects de votre impact peuvent vous échapper.</p>`);
      // Dimensions contextuelles : repli générique
      poseSection('ia-dim_stress','Sous tension', null, `<p>Votre rapport au stress reflète votre tempérament.</p>`);
      poseSection('ia-dim_motivation','Vos moteurs', null, `<p>Vos moteurs profonds guident vos choix.</p>`);
      poseSection('ia-dim_risque','Votre boussole', null, `<p>Votre rapport au risque éclaire vos décisions.</p>`);
      poseSection('ia-dim_changement','Face au mouvement', null, `<p>Votre rapport au changement façonne votre adaptabilité.</p>`);
      poseSection('ia-dim_conflit','Dans la friction', null, `<p>Votre posture face au conflit révèle votre style relationnel.</p>`);
      // Dimensions de pilotage : repli par règles (personnalisé selon le profil mesuré)
      if (res.contextuelPlus) {
        const cp = res.contextuelPlus;
        const fb = (dim) => `<p>${(DIM_PLUS_FALLBACK[dim] && DIM_PLUS_FALLBACK[dim][cp[dim]]) || ''}</p>`;
        if (cp.energie) poseSection('ia-dim_energie','Votre tempo', null, fb('energie'));
        if (cp.collaboration) poseSection('ia-dim_collaboration','Avec les autres', null, fb('collaboration'));
        if (cp.autorite) poseSection('ia-dim_autorite','Vous et le cadre', null, fb('autorite'));
        if (cp.reconnaissance) poseSection('ia-dim_reconnaissance','Votre carburant', null, fb('reconnaissance'));
      }
      // Sans génération IA, le bloc des tensions s'efface proprement
      const zTensionsFb = document.getElementById('ia-tensions');
      if (zTensionsFb) {
        const tagTFb = zTensionsFb.previousElementSibling;
        if (tagTFb && tagTFb.classList.contains('r-section-tag')) tagTFb.remove();
        zTensionsFb.remove();
      }
      posefallbackActions(dc);
    }
  }

  function posefallbackActions(dc){
    const zone = document.getElementById('ia-actions');
    if(!zone) return; // bloc retiré (mode candidat)
    const fb=(dc.leviers||['Affirmer vos besoins avec assurance','Oser le désaccord constructif']);
    zone.innerHTML=`<div class="r-actions-grid">`+
      fb.map((l,i)=>`<div class="r-action" id="act-${i}" onclick="Result.toggleAction(${i})"><div class="r-action-check">✓</div><p>${l}</p></div>`).join('')+`</div>`;
  }

  // ---- Moment 3 : recueil d'avis (validation + matière pour les défis) ----
  const avis = {};

  function finishSeedup(){
    showMoment3();
  }

  function showMoment3(){
    const sb0 = document.getElementById('r-selbar');
    if (sb0) sb0.classList.remove('on');
    const m3 = SINEA_DATA.moment3;
    let scr = document.getElementById('screen-moment3');
    if (!scr) {
      scr = document.createElement('section');
      scr.id = 'screen-moment3';
      scr.className = 'screen';
      (document.querySelector('.app') || document.body).appendChild(scr);
    }
    const noteQ = m3.questions.find(q => q.type === 'note');
    const notesHtml = Array.from({length: noteQ.max}, (_, i) => {
      const v = i + 1;
      return `<button class="m3-note" id="m3n-${v}" onclick="Result.setNote(${v})">${v}</button>`;
    }).join('');
    const textQs = m3.questions.filter(q => q.type === 'texte_court').map(q => `
      <div class="m3-field">
        <label class="m3-q" for="m3i-${q.id}">${q.question}${q.optionnel ? ' <span class="m3-opt">(optionnel)</span>' : ''}</label>
        <textarea class="m3-input" id="m3i-${q.id}" rows="2" placeholder="${q.placeholder}" oninput="Result.setAvis('${q.id}', this.value)"></textarea>
      </div>`).join('');
    scr.innerHTML = `
      <div class="m3-scroll">
        <button class="qo-back" onclick="Result.backFromMoment3()">← Retour au portrait</button>
        <div class="m3-head">
          <div class="m3-kicker">Dernière étape</div>
          <h2 class="m3-title">Votre ressenti</h2>
          <p class="m3-sub">${m3.intro}</p>
        </div>
        <div class="m3-field m3-field-note">
          <label class="m3-q">${noteQ.question}</label>
          <div class="m3-notes">${notesHtml}</div>
          <div class="m3-notes-labels"><span>${noteQ.min_label}</span><span>${noteQ.max_label}</span></div>
        </div>
        <div class="m3-field m3-field-note">
          <label class="m3-q">Ce portrait me donne des actions concrètes</label>
          <div class="m3-notes">${[1,2,3,4,5].map(i => `<button type="button" class="m3-note" id="m3u-${i}" onclick="Result.setNoteExtra('AVIS_UTILITE','m3u',${i})">${i}</button>`).join('')}</div>
          <div class="m3-notes-labels"><span>Pas vraiment</span><span>Totalement</span></div>
        </div>
        <div class="m3-field m3-field-note">
          <label class="m3-q">Le portrait est clair et facile à comprendre</label>
          <div class="m3-notes">${[1,2,3,4,5].map(i => `<button type="button" class="m3-note" id="m3c-${i}" onclick="Result.setNoteExtra('AVIS_CLARTE','m3c',${i})">${i}</button>`).join('')}</div>
          <div class="m3-notes-labels"><span>Pas vraiment</span><span>Totalement</span></div>
        </div>
        <div class="m3-field m3-field-note">
          <label class="m3-q">J'ai appris quelque chose sur moi</label>
          <div class="m3-notes">${[1,2,3,4,5].map(i => `<button type="button" class="m3-note" id="m3a-${i}" onclick="Result.setNoteExtra('AVIS_APPRIS','m3a',${i})">${i}</button>`).join('')}</div>
          <div class="m3-notes-labels"><span>Rien de neuf</span><span>Une vraie découverte</span></div>
        </div>
        <div class="m3-field m3-field-note">
          <label class="m3-q">La longueur de ce portrait</label>
          <div class="m3-notes m3-notes-mots">${[['Trop long',1],['Bien dosée',2],["J'en voulais plus",3]].map(p => `<button type="button" class="m3-note m3-note-mot" id="m3l-${p[1]}" onclick="Result.setNoteExtra('AVIS_LONGUEUR','m3l',${p[1]})">${p[0]}</button>`).join('')}</div>
        </div>
        ${textQs}
        <button class="btn-primary m3-submit" id="m3-submit" disabled onclick="Result.submitMoment3()">Découvrir mes défis SeedUp</button>
      </div>`;
    document.querySelectorAll('.screen.active').forEach(s => s.classList.remove('active'));
    scr.classList.add('active');
    window.scrollTo(0, 0);
  }

  // ===== L'essentiel : le profil en un coup d'œil, avant l'analyse complète =====
  // Entièrement déterministe, assemblé depuis le contenu déjà généré : zéro coût.
  // Répond à la personne surprise par son profil : la clé naturel/adapté d'abord,
  // puis ses propres réponses comme trace, puis trois repères d'action.
  const TRAITS_FR_ESS = { E: "l'aisance sociale", A: "la chaleur relationnelle", C: "la rigueur", N: "la sensibilité émotionnelle", O: "la curiosité" };
  function poserEssentiel(res, c){
    if (document.getElementById('essentiel-bloc')) return;
    const corpsR = document.getElementById('r-body');
    if (!corpsR || !corpsR.firstChild || !res || !res.dominante) return;
    const sansGras = (t) => String(t || '').replace(/\*\*/g, '');
    const prem = (t) => { const m = sansGras(t).split(/(?<=\.)\s/); return (m[0] || '').trim(); };
    const famC = (window.Competences && window.Competences.COULEURS_FAMILLES) || { RELATION: '#F98272', ACTION: '#E8951A', STRUCTURE: '#2C97E0', VISION: '#5E59C7' };
    const blend = res.blend || {};
    const trio = [res.dominante].concat(res.secondaires || []).slice(0, 3);
    let h = '<div class="ess" id="essentiel-bloc"><div class="ess-kicker">Avant de lire · la clé et la fiabilité</div>';
    // La clé de lecture naturel / adapté, quand l'écart est significatif
    const na = res.naturelAdapte;
    if (na && typeof na.moyenneEcart === 'number' && na.moyenneEcart >= 15 && na.ecarts){
      let traitMax = '', vMax = 0;
      Object.entries(na.ecarts).forEach(([t, v]) => { if (Math.abs(v) > Math.abs(vMax)) { vMax = v; traitMax = t; } });
      h += '<div class="ess-cle"><span class="ess-cle-tag">La clé de lecture</span> Ce portrait décrit votre <b>nature profonde</b>. Au travail, vous vous adaptez fortement, surtout sur ' + (TRAITS_FR_ESS[traitMax] || traitMax) + ' (' + (vMax > 0 ? '+' : '') + Math.round(vMax) + ' points). Si le portrait vous surprend, c\'est sans doute votre personnage professionnel qui lit votre naturel : les deux sont vrais, l\'un se choisit, l\'autre se recharge.</div>';
    }
    // Les trois repères d'action vivent au chapitre Passer à l'action, où
    // Zohra les attendait, en tête du bloc, juste avant les vigilances.
    const conseils = (c && c.angles_coaching && Array.isArray(c.angles_coaching.conseils)) ? c.angles_coaching.conseils.slice(0, 3) : [];
    if (conseils.length){
      const b3 = document.getElementById('b3');
      if (b3 && !document.getElementById('reperes-agir')) {
        const rep = document.createElement('div');
        rep.id = 'reperes-agir';
        rep.innerHTML = '<div class="r-section-tag" role="heading" aria-level="3">Trois repères pour agir</div><div class="r-card"><ul class="ess-liste">' + conseils.map(x => '<li>' + sansGras(x) + '</li>').join('') + '</ul></div>';
        const tete = b3.querySelector('.r-bloc-head');
        if (tete && tete.nextSibling) b3.insertBefore(rep, tete.nextSibling.nextSibling || tete.nextSibling);
        else b3.appendChild(rep);
      }
    }
    // La fiabilité, dite simplement et honnêtement (v144) : le sérieux de la passation
    // d'abord, puis la nuance, qui décrit la personne et ne la pénalise jamais.
    const f = res.fiabilite;
    if (f && typeof f.score === 'number'){
      const nu = f.nuance || {};
      const NUANCE_TRAITS = { extraversion: 'votre énergie sociale', agreabilite: 'votre rapport aux autres', conscience: 'votre rapport à l\'organisation', neuroticisme: 'votre rapport aux émotions', ouverture: 'votre rapport aux idées' };
      const etat = f.statut === 'non_exploitable' ? 'n\'est <b>pas exploitable</b> en l\'état' : (f.statut === 'a_verifier' ? 'est <b>à vérifier</b>' : 'est <b>sérieuse</b>');
      const releves = (f.signaux || []).map(x => String((x && x.detail) || '').toLowerCase()).filter(Boolean).join(', ');
      h += '<div class="ess-fiab">Votre passation ' + etat + (f.statut !== 'serieuse' && releves ? ' (' + releves + ')' : '') + '.'
        + (f.statut === 'a_verifier' ? ' Le portrait donne des tendances, à confirmer avec votre formateur.' : '')
        + (f.statut === 'non_exploitable' ? ' Le portrait reste indicatif : une nouvelle passation, au calme, le rendra fiable.' : '')
        + (nu.niveau === 'très nuancée' && NUANCE_TRAITS[f.traitTension] ? ' Vos réponses sont nuancées sur ' + NUANCE_TRAITS[f.traitTension] + ', un trait qui se vit chez vous selon les situations : l\'échange avec votre formateur l\'éclairera.' : '')
        + '</div>';
    }
    // Le regard des autres, une ligne : le 360 est la fonctionnalité à faire
    // connaître, une personne sur huit l'avait reçu au re-pilote.
    h += '<p class="ess-mir">Le regard des autres compte aussi : le Feedback 360 vous attend dans votre espace personnel.</p>';
    h += '</div>';
    // Sans clé de lecture ni fiabilité, le bloc n'a rien à dire : il s'efface.
    if (h.indexOf('ess-cle') < 0 && h.indexOf('ess-fiab') < 0) return;
    const zone = document.createElement('div');
    zone.innerHTML = h;
    corpsR.insertBefore(zone.firstChild, corpsR.firstChild);
    // Le jalon de lecture : quand la fin du portrait entre à l'écran
    try {
      if (!window.__jalonLecture && 'IntersectionObserver' in window) {
        const jetonL = new URLSearchParams(window.location.search).get('token') || '';
        if (jetonL) {
          window.__jalonLecture = true;
          const sentinelle = document.createElement('div');
          sentinelle.id = 'fin-lecture';
          corpsR.appendChild(sentinelle);
          const obsL = new IntersectionObserver(function (entries) {
            if (entries.some(function (e2) { return e2.isIntersecting; })) {
              obsL.disconnect();
              fetch(API_BASE + '/progression', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'jalon', jeton: jetonL, jalon: 'lecture' }) }).catch(function () {});
            }
          }, { threshold: 0.1 });
          obsL.observe(sentinelle);
        }
      }
    } catch (e) {}
    // La page Forces et vigilances, scannable en dix secondes, sous l'Essentiel
    try {
      if (window.Visuels && window.Competences && res.scoresBigFive && !document.getElementById('fv-bloc')) {
        const dimsFV = res.speDims || {};
        const compsFV = window.Competences.scorer(res.scoresBigFive, res.naturelAdapte && res.naturelAdapte.ecarts, dimsFV);
        const priFV = window.Competences.prioriser(compsFV, (dimsFV.closing !== undefined || dimsFV.objection !== undefined) ? 'commercial' : 'manager');
        const fvHtml = window.Visuels.forcesVigilancesHtml(compsFV, priFV);
        if (fvHtml) {
          const zfv = document.createElement('div');
          zfv.innerHTML = '<div id="fv-bloc"><div class="r-section-tag" role="heading" aria-level="3">Vos forces et vos vigilances</div><div class="r-card">' + fvHtml + '</div></div>';
          const blocEss = document.getElementById('essentiel-bloc');
          blocEss.parentNode.insertBefore(zfv.firstChild, blocEss.nextSibling);
        }
      }
    } catch (e) { console.warn('[Sinéa]', e); }
  }

  function setNote(v){
    avis.AVIS_RESSEMBLANCE = v;
    const max = SINEA_DATA.moment3.questions.find(q => q.type === 'note').max;
    for (let i = 1; i <= max; i++) {
      document.getElementById('m3n-' + i).classList.toggle('sel', i <= v);
    }
    // la note rend le bouton actif (le reste est optionnel/incitatif)
    document.getElementById('m3-submit').disabled = false;
  }

  function setAvis(id, val){ avis[id] = val; }

  function setNoteExtra(cle, prefixe, v){
    avis[cle] = v;
    for (let i = 1; i <= 5; i++) {
      const el = document.getElementById(prefixe + '-' + i);
      if (el) el.classList.toggle('sel', cle === 'AVIS_LONGUEUR' ? i === v : i <= v);
    }
  }

  function backFromMoment3(){
    document.getElementById('screen-moment3').classList.remove('active');
    document.getElementById('screen-result').classList.add('active');
  }

  function backFromDefis(){
    document.getElementById('screen-defis').classList.remove('active');
    showMoment3();
  }

  function submitMoment3(){
    sauvegarderInteractionsImmediat();
    showDefis();
  }

  // ---- Écran des défis SeedUp ----
  // Les défis générés par l'IA se conservent : en mémoire locale pour la
  // session et l'appareil, et dans les interactions Airtable pour retrouver
  // les mêmes défis depuis n'importe où. Quitter l'écran ne perd plus rien,
  // et une réouverture rend les mêmes défis au lieu d'en générer d'autres.
  const DEFIS_URL = API_BASE + "/defis";
  let defisGeneres = null;
  function cleDefis(){ return 'sinea_defis_' + ((RES && RES.diagType) || 'classic'); }
  function lireDefisConserves(){
    if (Array.isArray(defisGeneres) && defisGeneres.length) return defisGeneres;
    try {
      const d = JSON.parse(localStorage.getItem(cleDefis()) || 'null');
      if (Array.isArray(d) && d.length) { defisGeneres = d; return d; }
    } catch (e) {}
    return null;
  }
  function conserverDefis(defis){
    if (!Array.isArray(defis) || !defis.length) return;
    defisGeneres = defis;
    try { localStorage.setItem(cleDefis(), JSON.stringify(defis)); } catch (e) {}
    sauvegarderInteractions();
  }

  async function showDefis(){
    const sb0 = document.getElementById('r-selbar');
    if (sb0) sb0.classList.remove('on');
    let scr = document.getElementById('screen-defis');
    if (!scr) {
      scr = document.createElement('section');
      scr.id = 'screen-defis';
      scr.className = 'screen';
      (document.querySelector('.app') || document.body).appendChild(scr);
    }
    // écran de chargement le temps de générer
    scr.innerHTML = `
      <div class="defis-scroll">
        <div class="defis-loading">
          <span class="mini-spin"></span>
          <p>Création de vos défis personnalisés...</p>
        </div>
      </div>`;
    document.querySelectorAll('.screen.active').forEach(s => s.classList.remove('active'));
    scr.classList.add('active');
    window.scrollTo(0, 0);

    // Des défis déjà générés se réaffichent à l'identique, sans appel réseau.
    const conserves = lireDefisConserves();
    if (conserves) { renderDefis(scr, conserves); return; }

    // Construire le payload défis : profil + avis
    const payload = {
      profil: {
        dominante: RES.dominante.nom,
        famille: RES.dominante.famille,
        secondaires: RES.secondaires.map(s => s.nom),
        bigFive: RES.scoresBigFive
      },
      spe: (RES.diagType && RES.diagType !== 'classic') ? RES.diagType : null,
      thematique: (typeof window !== 'undefined' && window.SINEA_THEME) ? window.SINEA_THEME : (RES.thematique || null),
      avis: {
        resonance: avis.AVIS_RESONANCE || '',
        priorite: avis.AVIS_PRIORITE || '',
        defi_pro: avis.AVIS_DEFI_PRO || ''
      },
      plan_progression: (planSpeCourant || []).map(a => a.titre).filter(Boolean)
    };

    try {
      const r = await fetch(DEFIS_URL, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!r.ok) throw new Error("Défis " + r.status);
      const d = await r.json();
      const defis = d.defis || d.contenu || [];
      conserverDefis(defis);
      renderDefis(scr, defis);
    } catch (e) {
      // Fallback : message clair si le backend n'est pas joignable
      renderDefis(scr, null);
    }
  }

  function renderDefis(scr, defis){
    let cards = '';
    if (defis && Array.isArray(defis) && defis.length) {
      cards = defis.map((df, i) => `
        <div class="defi-card">
          <div class="defi-num">Défi ${i + 1}</div>
          <h3 class="defi-titre">${df.titre || ''}</h3>
          <p class="defi-texte">${df.defi || df.description || ''}</p>
          ${df.duree ? `<div class="defi-meta">${df.duree} min · niveau ${df.niveau || 1}</div>` : ''}
        </div>`).join('');
    } else {
      cards = `<div class="defi-card"><p class="defi-texte">Vos défis personnalisés seront générés ici une fois l'application connectée à votre espace SeedUp.</p></div>`;
    }
    scr.innerHTML = `
      <div class="defis-scroll">
        <button class="qo-back" onclick="Result.backFromDefis()">← Retour</button>
        <div class="defis-head">
          <div class="defis-kicker">SeedUp</div>
          <h2 class="defis-title">Vos premiers défis</h2>
          <p class="defis-sub">Choisissez un défi par jour. Chacun ancre une prise de conscience de votre portrait dans votre quotidien.</p>
        </div>
        <div class="defis-list">${cards}</div>
        <div class="defis-foot">
          <p>Ces défis vous accompagnent sur les prochaines semaines, à votre rythme.</p>
        </div>
      </div>`;
    window.scrollTo(0, 0);
  }

  function brancherQ16(){
    const carte = document.querySelector('#screen-result .r-q16-card');
    if (carte && !carte.querySelector('.q16-details')) {
      const zones = carte.querySelector('.q16-zones');
      const flex = carte.querySelector('.q16-flex');
      const lect = carte.querySelector('.q16-lecture');
      if (zones && flex) {
        const det = document.createElement('details');
        det.className = 'q16-details';
        det.innerHTML = '<summary>Explorer la carte complète des ' + window.Competences.REFERENTIEL.length + ' compétences</summary>';
        try { if (window.matchMedia && matchMedia('(min-width: 900px)').matches) det.open = true; } catch (e) {}
        zones.parentNode.insertBefore(det, lect || zones);
        if (lect) det.appendChild(lect);
        det.appendChild(zones);
        det.appendChild(flex);
      }
    }
    if (!carte || carte.__q16) return;
    carte.__q16 = true;
    const svg = carte.querySelector('svg.q16');
    const allumer = function (id, on) {
      carte.querySelectorAll('[data-comp="' + id + '"]').forEach(function (el) { el.classList.toggle('q16-hi', on); });
      if (svg) svg.classList.toggle('q16-focus', on);
    };
    carte.addEventListener('mouseover', function (e) { const el = e.target.closest && e.target.closest('[data-comp]'); if (el) allumer(el.getAttribute('data-comp'), true); });
    carte.addEventListener('mouseout', function (e) { const el = e.target.closest && e.target.closest('[data-comp]'); if (el) allumer(el.getAttribute('data-comp'), false); });
    if (window.Visuels && Visuels.brancherTooltip) Visuels.brancherTooltip(carte);
    carte.addEventListener('click', function (e) {
      const el = e.target.closest && e.target.closest('[data-comp]');
      if (!el) return;
      const id = el.getAttribute('data-comp');
      const ref = (window.Competences && Competences.REFERENTIEL || []).find(function (r2) { return r2.id === id; });
      const zone = carte.querySelector('#q16-def');
      if (ref && zone) zone.innerHTML = '<b>' + echapHtml(ref.nom) + '</b> · ' + echapHtml(ref.def);
    });
  }
  function setModeLecture(mode){
    const scr = document.getElementById('screen-result');
    if (!scr) return;
    scr.classList.toggle('mode-spe', mode === 'spe');
    let cta = document.getElementById('r-cta-complet');
    if (mode === 'spe') {
      if (!cta) {
        cta = document.createElement('div');
        cta.id = 'r-cta-complet';
        cta.className = 'r-cta-complet';
        cta.innerHTML = '<div class="r-ctac-k">Votre lecture continue</div><h3 class="r-ctac-t">Le portrait complet vous attend.</h3><p>Personnalit\u00e9, tensions, dimensions profondes et comp\u00e9tences, la lecture int\u00e9grale prend environ quinze minutes.</p><button type="button" class="r-ctac-btn" onclick="Result.setModeLecture(\'\');window.scrollTo({top:0,behavior:\'smooth\'});">Lire mon portrait complet</button>';
        const clo = scr.querySelector('.r-cloture');
        if (clo && clo.parentNode) clo.parentNode.insertBefore(cta, clo);
        else (scr.querySelector('.r-screen') || scr).appendChild(cta);
      }
      cta.style.display = '';
    } else if (cta) {
      cta.style.display = 'none';
    }
    construireSommaire();
  }

  function construireEssentiel(res){
    try {
      const ancien = document.getElementById('r-essentiel');
      if (ancien) ancien.remove();
      if (!res || !res.dominante) return;
      const hero = document.getElementById('r-hero');
      if (!hero || !hero.parentNode) return;
      const bf = res.scoresBigFive || res.bigFive;
      let appuis = [];
      try {
        if (window.Competences && bf) appuis = Competences.scorer(bf, (res.naturelAdapte && res.naturelAdapte.ecarts) || null, null).filter(function(c){ return c.zone === 'appui'; }).sort(function(a,b){ return Math.min(b.potentiel,b.expression) - Math.min(a.potentiel,a.expression); }).slice(0, 3).map(function(c){ return c.nom; });
      } catch (e) {}
      const t0 = (Array.isArray(res.tensions) && res.tensions[0] && (res.tensions[0].analyse || res.tensions[0].titre)) || '';
      const tension = String(t0).split('.')[0].slice(0, 150);
      const rar = rarete(res.dominante.nom) || {};
      const tuiles = [];
      if (appuis.length === 3) tuiles.push('<div class="r-ess-tuile"><div class="r-ess-k">Vos trois appuis</div><ul class="r-ess-list">' + appuis.map(function(n){ return '<li>' + n + '</li>'; }).join('') + '</ul></div>');
      if (tension) tuiles.push('<div class="r-ess-tuile"><div class="r-ess-k">Votre tension \u00e0 conna\u00eetre</div><p class="r-ess-p">' + tension + '.</p></div>');
      if (rar.affichage || rar.pct) tuiles.push('<div class="r-ess-tuile"><div class="r-ess-k">Votre singularit\u00e9</div><div class="r-ess-num">' + (rar.affichage || fmtPct(rar.pct)) + '</div><p class="r-ess-p">partagent votre combinaison d\'arch\u00e9types.</p></div>');
      if (tuiles.length < 2) return;
      const d = document.createElement('section');
      d.id = 'r-essentiel';
      d.className = 'r-essentiel';
      d.innerHTML = '<div class="r-ess-head"><span class="r-ess-kicker">L\'essentiel \u00b7 deux minutes</span><h2 class="r-ess-titre">' + String(res.dominante.nom) + ', en bref.</h2></div><div class="r-ess-grid">' + tuiles.join('') + '</div><button type="button" class="r-ess-btn" onclick="var b=document.querySelector(\'#screen-result .r-bloc\');if(b)b.scrollIntoView({behavior:\'smooth\',block:\'start\'});">Entrer dans le portrait</button><p class="r-ess-note">Lecture compl\u00e8te : <span id="r-duree-tot">\u2248 40 min</span>. Votre position se retient, vous reprenez o\u00f9 vous vous \u00eates arr\u00eat\u00e9.</p>';
      hero.parentNode.insertBefore(d, hero.nextSibling);
    } catch (e) { console.warn('[Sin\u00e9a]', e); }
  }

  function construireSommaire(){
    const scr = document.getElementById('screen-result');
    if (!scr) return;
    ['r-sommaire', 'r-sommaire-mob'].forEach(function(id){ const e = document.getElementById(id); if (e) e.remove(); });
    if (scr.__sommObs) { try { scr.__sommObs.disconnect(); } catch (e) {} scr.__sommObs = null; }
    // En lecture d'un module métier, les chapitres à parcourir sont ceux du
    // module. En lecture du socle, ce sont les blocs du portrait.
    const lectureSpe = scr.classList.contains('mode-spe');
    const blocs = Array.from(scr.querySelectorAll(lectureSpe ? '.spe-chap' : '.r-bloc'))
      .filter(function(b){ return b.offsetParent !== null; });
    if (blocs.length < 3) return;
    const items = blocs.map(function(b, i){
      if (!b.id) b.id = 'chap-' + (i + 1);
      const tEl = b.querySelector('.r-bloc-head h2') || b.querySelector('.spe-chap-head h3')
        || b.querySelector('.r-section-tag') || b.querySelector('h2') || b.querySelector('h3');
      let t = tEl ? tEl.textContent.trim() : 'Chapitre ' + (i + 1);
      t = t.replace(/^\d+\s*\u00b7\s*/, '').slice(0, 38);
      return { id: b.id, t: t };
    });
    const num = function(i){ return (i + 1 < 10 ? '0' : '') + (i + 1); };
    // v142 : la duree reelle de chaque chapitre, comptee sur le texte rendu
    const minutes = blocs.map(function(b){ return Math.max(1, Math.round((b.textContent || '').split(/\s+/).length / 200)); });
    const totalMin = minutes.reduce(function(x, y){ return x + y; }, 0);
    const dTot = document.getElementById('r-duree-tot');
    if (dTot) dTot.textContent = '\u2248 ' + totalMin + ' min';
    const boutons = items.map(function(it, i){ return '<button type="button" class="somm-b" data-cible="' + it.id + '">' + num(i) + ' \u00b7 ' + it.t + '<i class="somm-min">' + minutes[i] + ' min</i></button>'; }).join('');
    const nav = document.createElement('nav');
    nav.id = 'r-sommaire';
    nav.setAttribute('aria-label', 'Sommaire du portrait');
    nav.innerHTML = '<div class="somm-t">Sommaire</div>' + boutons + '<div class="somm-cpt" id="somm-cpt">1 / ' + items.length + '</div>';
    scr.appendChild(nav);
    const mob = document.createElement('div');
    mob.id = 'r-sommaire-mob';
    mob.innerHTML = '<button type="button" class="somm-mob-btn" id="somm-mob-btn"><span id="somm-mob-cur">01 \u00b7 ' + items[0].t + '</span><span class="somm-mob-cpt" id="somm-mob-cpt">1 / ' + items.length + '</span></button><div class="somm-mob-liste" id="somm-mob-liste">' + boutons + '</div>';
    const ancreMob = document.getElementById('r-essentiel') || document.getElementById('r-hero');
    if (ancreMob && ancreMob.parentNode) ancreMob.parentNode.insertBefore(mob, ancreMob.nextSibling);
    function aller(id){
      const b = document.getElementById(id);
      if (b && b.classList.contains('chap-plie')) ouvrirChapitre(id);
      if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const li = document.getElementById('somm-mob-liste');
      if (li) li.classList.remove('open');
    }
    document.querySelectorAll('#r-sommaire .somm-b, #r-sommaire-mob .somm-b').forEach(function(b){ b.onclick = function(){ aller(this.getAttribute('data-cible')); }; });
    const btnMob = document.getElementById('somm-mob-btn');
    if (btnMob) btnMob.onclick = function(){ const li = document.getElementById('somm-mob-liste'); if (li) li.classList.toggle('open'); };

    // Le sommaire mobile s'efface à la descente et revient à la remontée, ce qui
    // rend les visuels du portrait entièrement visibles pendant la lecture.
    if (scr.__sommScroll) window.removeEventListener('scroll', scr.__sommScroll);
    let dernierY = window.scrollY || 0;
    scr.__sommScroll = function(){
      const y = window.scrollY || 0;
      const liste = document.getElementById('somm-mob-liste');
      const ouvert = liste && liste.classList.contains('open');
      const descend = y > dernierY + 6;
      const remonte = y < dernierY - 6;
      if (descend && y > 240 && !ouvert) mob.classList.add('somm-cache');
      else if (remonte || y <= 240 || ouvert) mob.classList.remove('somm-cache');
      if (descend || remonte) dernierY = y;
    };
    window.addEventListener('scroll', scr.__sommScroll, { passive: true });
    const obs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        const id = en.target.id;
        const idx = items.findIndex(function(it){ return it.id === id; });
        if (idx < 0) return;
        document.querySelectorAll('.somm-b').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-cible') === id); });
        const cpt = document.getElementById('somm-cpt'); if (cpt) cpt.textContent = (idx + 1) + ' / ' + items.length;
        const cur = document.getElementById('somm-mob-cur'); if (cur) cur.textContent = num(idx) + ' \u00b7 ' + items[idx].t;
        const mc = document.getElementById('somm-mob-cpt'); if (mc) mc.textContent = (idx + 1) + ' / ' + items.length;
        try { if (idx > 0) localStorage.setItem('sinea_reprise', JSON.stringify({ id: id, t: items[idx].t, n: idx + 1 })); } catch (e2) {}
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    blocs.forEach(function(b){ obs.observe(b); });
    scr.__sommObs = obs;
    // v142 : la reprise de lecture, un bandeau discret quand une position est retenue
    try {
      const rep = JSON.parse(localStorage.getItem('sinea_reprise') || 'null');
      if (rep && rep.id && document.getElementById(rep.id) && !document.getElementById('r-reprendre')) {
        const bd = document.createElement('div');
        bd.id = 'r-reprendre';
        bd.innerHTML = '<button type="button" class="r-reprendre-btn">Reprendre au chapitre ' + (rep.n || '') + ' \u00b7 ' + (rep.t || '') + '</button>';
        const ess = document.getElementById('r-essentiel');
        if (ess && ess.parentNode) ess.parentNode.insertBefore(bd, ess.nextSibling);
        bd.querySelector('button').onclick = function(){
          const c = document.getElementById(rep.id);
          if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
          bd.remove();
        };
      }
    } catch (e3) {}
  }

  // ===== La lecture par chapitres =====
  // L'idée de Mathis, reprise par François : le portrait se donne par paliers.
  // Version douce pour préserver les quatre lecteurs qui le trouvent bien dosé.
  // Le premier chapitre s'offre entier. Les suivants se présentent fermés,
  // avec leur accroche et leur temps de lecture, et s'ouvrent d'un geste.
  // Un lien déplie tout pour la lecture intégrale. Chaque ouverture se
  // mémorise par module, un chapitre lu reste ouvert aux visites suivantes.
  const CHAPITRES_PLIABLES = ['b-dims', 'b2', 'b3', 'b-spe'];
  function cleChapitres(){ return 'sinea_chap_' + ((RES && RES.diagType) || 'classic'); }
  function chapitresOuverts(){
    try { return JSON.parse(localStorage.getItem(cleChapitres()) || '{}') || {}; } catch (e) { return {}; }
  }
  function ouvrirChapitre(id, sansMemoire){
    const bloc = document.getElementById(id);
    if (!bloc) return;
    bloc.classList.remove('chap-plie');
    const c = bloc.querySelector('.chap-cover');
    if (c) c.remove();
    if (!sansMemoire) {
      try {
        const o = chapitresOuverts(); o[id] = 1;
        localStorage.setItem(cleChapitres(), JSON.stringify(o));
      } catch (e) {}
    }
    try { construireSommaire(); } catch (e) {}
  }
  function deplierTout(){
    CHAPITRES_PLIABLES.forEach(function (id) { ouvrirChapitre(id); });
  }
  function tempsLectureMin(bloc){
    const mots = String(bloc.innerText || '').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(mots / 200));
  }
  function poserChapitres(){
    if (!RES || RES.modeCampagne === 'recrutement') return;
    const scr = document.getElementById('screen-result');
    if (scr && scr.classList.contains('mode-spe')) return;
    const deja = chapitresOuverts();
    let premier = true;
    CHAPITRES_PLIABLES.forEach(function (id) {
      const bloc = document.getElementById(id);
      if (!bloc || deja[id] || bloc.classList.contains('chap-plie')) return;
      const tag = bloc.querySelector('.r-section-tag');
      const accroche = tag ? String(tag.textContent || '').trim().slice(0, 80) : '';
      const min = tempsLectureMin(bloc);
      bloc.classList.add('chap-plie');
      const cover = document.createElement('div');
      cover.className = 'chap-cover';
      cover.innerHTML = (accroche ? '<p class="chap-accroche">' + accroche + '…</p>' : '')
        + '<button type="button" class="chap-ouvrir" onclick="Result.ouvrirChapitre(\'' + id + '\')">Lire ce chapitre · ' + min + ' min</button>'
        + (premier ? '<button type="button" class="chap-tout" onclick="Result.deplierTout()">ou tout déplier</button>' : '');
      premier = false;
      const tete = bloc.querySelector('.r-bloc-head');
      if (tete) tete.insertAdjacentElement('afterend', cover);
      else bloc.insertBefore(cover, bloc.firstChild);
    });
    try { construireSommaire(); } catch (e) {}
  }

  let _lect = null;
  function traceurLecture(res){
    try {
      if (_lect && _lect.obs) { try { _lect.obs.disconnect(); } catch (e) {} }
      const blocs = Array.from(document.querySelectorAll('#screen-result .r-bloc')).filter(function (b) { return b.offsetParent !== null; });
      if (!blocs.length) return;
      _lect = { mod: (res && res.diagType) || 'socle', depuis: {}, cumul: {}, titres: {}, obs: null, envoye: false };
      blocs.forEach(function (b, i) {
        if (!b.id) b.id = 'chap-' + (i + 1);
        const tEl = b.querySelector('.r-bloc-head h2') || b.querySelector('h2');
        _lect.titres[b.id] = (tEl ? tEl.textContent.trim() : b.id).slice(0, 40);
      });
      const obs = new IntersectionObserver(function (entries) {
        const t = Date.now();
        entries.forEach(function (en) {
          const id = en.target.id;
          if (en.isIntersecting) { _lect.depuis[id] = t; }
          else if (_lect.depuis[id]) { _lect.cumul[id] = (_lect.cumul[id] || 0) + (t - _lect.depuis[id]); delete _lect.depuis[id]; }
        });
      }, { threshold: 0.05 });
      blocs.forEach(function (b) { obs.observe(b); });
      _lect.obs = obs;
    } catch (e) {}
  }
  function envoyerLecture(){
    try {
      if (!_lect || _lect.envoye) return;
      const t = Date.now();
      Object.keys(_lect.depuis).forEach(function (id) { _lect.cumul[id] = (_lect.cumul[id] || 0) + (t - _lect.depuis[id]); });
      const chapitres = {};
      let total = 0;
      Object.keys(_lect.cumul).forEach(function (id) {
        const s = Math.round(_lect.cumul[id] / 1000);
        if (s >= 2) { chapitres[id] = { s: s, t: _lect.titres[id] || id }; total += s; }
      });
      if (total < 5) return;
      _lect.envoye = true;
      const corps = JSON.stringify({ action: 'lecture_chapitres', email: emailCourant || undefined, token: lireToken() || undefined, mod: _lect.mod, chapitres: chapitres });
      if (navigator.sendBeacon) navigator.sendBeacon(API_BASE + '/progression', corps);
      else fetch(API_BASE + '/progression', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: corps, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  window.__lectureDebug = function () { return _lect ? { cumul: _lect.cumul, depuis: Object.keys(_lect.depuis), envoye: _lect.envoye, titres: Object.keys(_lect.titres).length } : null; };
  window.addEventListener('pagehide', envoyerLecture);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') envoyerLecture(); });

  // Le module lu commande le mode de lecture. Le tunnel et l'espace passent
  // désormais par la même règle, ce qui évite d'ouvrir un module métier avec
  // les blocs et le sommaire du socle.
  function modeLecturePour(res){
    const t = String((res && res.diagType) || '').toLowerCase();
    return (t === 'manager' || t === 'commercial') ? 'spe' : '';
  }

  // ---- Les repères réels : votre trait face à la vraie population ----
  // Les normes vivent au back, agrégats anonymes recalculés des passations.
  // Posées dans SINEA_DATA.normes, percentileTrait fait le reste. Sous dix
  // passations, le portrait reste silencieux, une norme se mérite.
  const LIBELLES_TRAITS = { O: 'ouverture', C: 'exigence', E: 'énergie relationnelle', A: 'coopération', S: 'stabilité' };
  async function poserReperesReels(res){
    try {
      if (!res || !res.scoresBigFive) return;
      const r = await fetch(API_BASE + '/normes');
      if (!r.ok) return;
      const d = await r.json();
      if (!d || !d.traits || d.n < (d.min_requis || 200)) return; // v141 : un centile se mérite, deux cents profils au moins
      SINEA_DATA.normes = {};
      Object.keys(d.traits).forEach(function (t) { SINEA_DATA.normes[t] = d.traits[t].percentiles; });
      const bf = res.scoresBigFive;
      const tries = Object.keys(bf).filter(function (t) { return SINEA_DATA.normes[t]; })
        .sort(function (a2, b2) { return bf[b2] - bf[a2]; }).slice(0, 2);
      const lignes = tries.map(function (t) {
        const pct = Engine.percentileTrait(t, bf[t]);
        return pct ? 'Votre ' + (LIBELLES_TRAITS[t] || t) + ' dépasse ' + pct + ' % des ' + d.n + ' profils mesurés.' : '';
      }).filter(Boolean);
      if (!lignes.length) return;
      const b1 = document.getElementById('b1');
      if (!b1 || document.getElementById('reperes-reels')) return;
      const bloc = document.createElement('div');
      bloc.id = 'reperes-reels';
      bloc.innerHTML = '<div class="r-card r-reperes-reels"><div class="r-ia-tag">Repères réels</div>'
        + lignes.map(function (l) { return '<p>' + l + '</p>'; }).join('')
        + '<p class="rr-note">Calculé sur la population réelle Sinéa Profile, recalculé à chaque nouvelle passation.</p></div>';
      b1.appendChild(bloc);
    } catch (e) {}
  }

  // ---- La famille comme clé de lecture : bandeau, carte des quatre, fiche, poster ----
  // La famille d'abord, le personnage dedans. Un verbe par famille, sa question
  // intérieure, ce qui unit ses cinq personnages, et la clé de lecture des
  // quatre en douze lignes. Le contenu vit dans SINEA_DATA.familles_cle.
  const COULEURS_FAM_R = { RELATION: '#F98272', ACTION: '#E8951A', STRUCTURE: '#3EADFF', VISION: '#5E59C7' };
  const FONCE_FAM_R = { RELATION: '#e26856', ACTION: '#c97e0d', STRUCTURE: '#2b8fd9', VISION: '#4a45ad' };
  function poserFamilleClef(res){
    const zone = document.getElementById('famille-clef');
    const dom = res && res.dominante;
    const CLE = SINEA_DATA.familles_cle || {};
    if (!zone || !dom || !CLE[dom.famille]) return;
    const fam = dom.famille;
    const ordre = ['RELATION', 'ACTION', 'STRUCTURE', 'VISION'];
    const persosDe = function (f2) {
      return Object.keys(SINEA_DATA.personnages)
        .filter(function (id) { return SINEA_DATA.famille(id) === f2; })
        .map(function (id) { return { id: id, p: SINEA_DATA.personnages[id] }; });
    };
    const svgFam = function (g2, t2) {
      return '<svg width="' + t2 + '" height="' + t2 + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + (g2.symbole || '') + '</svg>';
    };
    const voix = ordre.map(function (k) {
      const g = CLE[k];
      const chips = persosDe(k).map(function (x) {
        const moi = k === fam && x.p.nom === dom.nom;
        return '<span class="fk-pn' + (moi ? ' moi' : '') + '"><img src="' + SINEA_DATA.image(x.id) + '.webp" alt="" loading="lazy">'
          + x.p.nom + (moi ? '<u>VOUS</u>' : '') + '</span>';
      }).join('');
      return '<div class="fk-voix' + (k === fam ? '' : ' loin') + '" style="--c:' + COULEURS_FAM_R[k] + ';--f:' + FONCE_FAM_R[k] + '">'
        + '<div class="fk-vt"><span class="fk-ic">' + svgFam(g, 18) + '</span><b>' + k + '</b><u>' + g.verbe + '</u><i>\u00ab ' + g.question + ' \u00bb</i></div>'
        + '<p class="fk-recit">' + g.recit + '</p>'
        + '<div class="fk-chips">' + chips + '</div></div>';
    }).join('');
    const poster = ordre.map(function (k) {
      const g = CLE[k];
      return '<div class="fk-cle-l"><div class="fk-cle-f" style="background:' + COULEURS_FAM_R[k] + '">' + g.verbe + '<i>\u00ab ' + g.question + ' \u00bb</i></div>'
        + '<div class="fk-cle-t"><p><b>Lui parler.</b> ' + g.parler + '</p><p><b>Sous tension.</b> ' + g.tension + '</p></div></div>';
    }).join('');
    zone.innerHTML = '<div class="fk-prologue"><div class="fk-k">LES 4 FAMILLES</div><p>'
      + (SINEA_DATA.familles_prologue || '') + '</p></div>'
      + voix
      + '<div class="fk-chute"><img src="' + SINEA_DATA.image(dom.nom) + '.webp" alt="" style="border-color:' + COULEURS_FAM_R[fam] + '">'
      + '<p>Ces quatre voix parlent en vous aussi, \u00e0 des volumes diff\u00e9rents. La plus forte, chez vous, c\u2019est <b>'
      + fam.charAt(0) + fam.slice(1).toLowerCase() + '</b>. Et dans cette famille, vous \u00eates <b>' + dom.nom + '</b>, 1 des '
      + persosDe(fam).length + ' personnages.</p></div>'
      + '<div class="fk-cle">' + poster + '</div>';
  }

  function poserCombinaison(res, rar){
    const zone = document.getElementById('combinaison-clef');
    if (!zone || !res || !res.dominante) return;
    const trio = [res.dominante].concat(res.secondaires || []).slice(0, 3);
    const blend = res.blend || {};
    const parts = trio.map(function (t) {
      return { nom: t.nom, fam: t.famille || SINEA_DATA.famille(t.nom), pct: blend[t.nom] || 0 };
    });
    const eq = parts.map(function (x) {
      return '<span class="cb-p" style="--c:' + (COULEURS_FAM_R[x.fam] || '#5E59C7') + '">' + x.nom + '<i>' + x.pct + '%</i></span>';
    }).join('<em>+</em>')
      + '<em>=</em><span class="cb-r">cette combinaison<i>' + (rar && rar.pct ? fmtPct(rar.pct) + ' des profils' : 'la v\u00f4tre') + '</i></span>';
    const tailles = [132, 92, 72];
    const persos = parts.map(function (x, i) {
      return '<span class="cb-a"><img src="' + SINEA_DATA.image(x.nom) + '.webp" alt="" style="width:' + tailles[i] + 'px;height:' + tailles[i] + 'px;border-color:' + (COULEURS_FAM_R[x.fam] || '#5E59C7') + '"><b style="background:' + (COULEURS_FAM_R[x.fam] || '#5E59C7') + '">' + x.pct + '%</b></span>';
    }).join('');
    const combis = (rar && rar.surN) ? Number(rar.surN).toLocaleString('fr-FR') : '1\u00a0976';
    const sur1000 = (rar && rar.pct) ? Math.max(1, Math.round(parseFloat(String(rar.pct).replace(',', '.')) * 10)) : null;
    zone.innerHTML = '<div class="cb"><div class="cb-eq">' + eq + '</div>'
      + '<div class="cb-trio">' + persos + '</div>'
      + '<div class="cb-sig"><div class="cb-l1">' + combis + ' combinaisons possibles. La v\u00f4tre :</div>'
      + '<div class="cb-combo">' + parts.map(function (x) { return '<s style="color:' + (COULEURS_FAM_R[x.fam] || '#5E59C7') + '">' + x.nom.replace(/^(Le |La |L\u2019|L')/, '') + ' ' + x.pct + '</s>'; }).join(' \u00b7 ') + '</div>'
      + (sur1000 ? '<div class="cb-n">' + sur1000 + ' <em>personne' + (sur1000 > 1 ? 's' : '') + ' sur</em> 1\u00a0000 <em>la partage' + (sur1000 > 1 ? 'nt' : '') + ', en th\u00e9orie</em></div>' : '')
      + '</div></div>';
  }

  function apresRender(res, mode){
    try { traceurLecture(res); _lect && (_lect.envoye = false); } catch (e) {}
    try { construireEssentiel(res); } catch (e) {}
    try { setModeLecture(mode === 'spe' ? 'spe' : modeLecturePour(res)); } catch (e) {}
    try { poserFamilleClef(res); } catch (e) {}
    try { poserCombinaison(res, res && res.dominante ? SINEA_DATA.raretePour(res.dominante.nom) : null); } catch (e) {}
    try { poserChapitres(); } catch (e) {}
    try { poserReperesReels(res); } catch (e) {}
  }

  function installerSommaireFlottant(){ construireSommaire(); }

  function installerBarreLecture(){
    const scr = document.getElementById('screen-result');
    if (!scr || scr.__lectureBar) return;
    scr.__lectureBar = true;
    const bar = document.createElement('div');
    bar.id = 'r-lecture-bar';
    bar.innerHTML = '<i></i>';
    scr.appendChild(bar);
    const jauge = bar.firstChild;
    const lire = function () {
      const scrScrolle = scr.scrollHeight > scr.clientHeight + 40;
      const haut = scrScrolle ? scr.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
      const max = scrScrolle ? (scr.scrollHeight - scr.clientHeight) : (document.documentElement.scrollHeight - window.innerHeight);
      jauge.style.width = (max > 0 ? Math.min(100, Math.round((haut / max) * 100)) : 0) + '%';
    };
    scr.addEventListener('scroll', lire, { passive: true });
    window.addEventListener('scroll', lire, { passive: true });
  }

  return { envoyerLecture, apresRender, ouvrirChapitre, deplierTout, modeLecturePour, setModeLecture, installerBarreLecture, installerSommaireFlottant, telechargerPortrait, telechargerFiche, setEmail, render, toggleValid, saveOpen, toggleAction, parierDim, parierStyle, finishSeedup, ouvrirNotation: showMoment3, setNote, setNoteExtra, setAvis, submitMoment3, backFromMoment3, backFromDefis, htmlCompatibilites, sauvegarderInteractionsImmediat };
})();

// Exposer Result globalement (pour que controller.js puisse appeler Result.htmlCompatibilites)
let notesAvis = {};
Result.noterEtoile = function(btn){
  try {
    const grp = btn.parentNode;
    const v = parseInt(btn.getAttribute('data-v'), 10);
    notesAvis[grp.getAttribute('data-k')] = v;
    grp.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', parseInt(x.getAttribute('data-v'), 10) <= v); });
    const env = document.getElementById('noter-envoyer');
    if (env && Object.keys(notesAvis).length >= 3) env.disabled = false;
  } catch (e) { console.error('[Sinéa] noterEtoile', e); }
};
Result.noterPortrait = function(){
  try {
    if (document.getElementById('noter-ov')) return;
    const jeton = (function(){ try { return new URLSearchParams(window.location.search).get('token') || ''; } catch (e) { return ''; } })();
    const ov = document.createElement('div');
    ov.id = 'noter-ov';
    ov.className = 'noter-ov';
    const ligne = function (k, lab) { return '<div class="noter-q"><span class="noter-lab">' + lab + '</span><span class="noter-stars" data-k="' + k + '">' + [1, 2, 3, 4, 5].map(function (v) { return '<button type="button" data-v="' + v + '" onclick="Result.noterEtoile(this)">★</button>'; }).join('') + '</span></div>'; };
    ov.innerHTML = '<div class="noter-card"><button type="button" class="noter-x" aria-label="Fermer">×</button>'
      + '<div class="noter-titre">Votre avis sur ce portrait</div>'
      + '<p class="noter-sub">Trente secondes, trois étoiles, et vos mots si le cœur vous en dit.</p>'
      + ligne('AVIS_RESSEMBLANCE', 'Ce portrait me ressemble')
      + ligne('AVIS_UTILITE', 'Il me donne des actions concrètes')
      + ligne('AVIS_CLARTE', 'Il est clair et agréable à lire')
      + '<textarea class="noter-verbatim" id="noter-verbatim" placeholder="Ce qui vous a le plus marqué ? (facultatif)"></textarea>'
      + '<button type="button" class="noter-envoyer" id="noter-envoyer" disabled>Envoyer mon avis</button>'
      + '<p class="noter-etat" id="noter-etat"></p></div>';
    document.body.appendChild(ov);
    notesAvis = {};
    ov.querySelector('.noter-x').onclick = function(){ ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    document.getElementById('noter-envoyer').onclick = function(){
      const btn = this;
      btn.disabled = true;
      btn.textContent = 'Envoi en cours...';
      const avis = Object.assign({}, notesAvis, { AVIS_VERBATIM: (document.getElementById('noter-verbatim').value || '').trim() || undefined });
      fetch('https://sinea-profile-ia.vercel.app/api/progression', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'avis_direct', jeton: jeton, type: (typeof res !== 'undefined' && res && res.type) || undefined, avis: avis }),
      }).then(function (rp) { return rp.json(); }).then(function (d) {
        if (d && d.ok) {
          ov.querySelector('.noter-card').innerHTML = '<div class="noter-titre">Merci !</div><p class="noter-sub">Votre avis nourrit directement la qualité des prochains portraits.</p>';
          window.__avisFait = true;
          try { if (window.App && App.majChecklist) App.majChecklist(); } catch (e) {}
          setTimeout(function(){ ov.remove(); }, 2600);
        } else {
          document.getElementById('noter-etat').textContent = 'L' + String.fromCharCode(39) + 'envoi a échoué (' + ((d && (d.error || d.raison)) || 'inconnu') + '). Réessayez.';
          btn.disabled = false;
          btn.textContent = 'Envoyer mon avis';
        }
      }).catch(function(){
        document.getElementById('noter-etat').textContent = 'Réseau indisponible, réessayez.';
        btn.disabled = false;
        btn.textContent = 'Envoyer mon avis';
      });
    };
  } catch (e) { console.error('[Sinéa] noterPortrait', e); }
};
window.Result = Result;
