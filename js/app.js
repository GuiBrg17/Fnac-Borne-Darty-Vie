/* =====================================================================
   Borne Darty Max & Fnac Vie Digitale — Fnac Jeanne d'Arc, Toulouse.
   Dans l'esprit de la borne Jeanne : écran de veille, questionnaire
   tactile, retour automatique à l'accueil après 90 s d'inactivité.
   Prix vérifiés le 9 décembre 2026 sur fnac.com et darty.com.
   ===================================================================== */

'use strict';

/* ---------- Données vérifiées (ne pas modifier les prix) ---------- */

export const SERVICES = {
  darty: {
    nom: 'Darty Max',
    formules: {
      essentiel: {
        nom: 'Essentiel',
        prix: '11,99 €/mois',
        detail: '1 univers au choix : gros électroménager, multimédia ou petit électroménager.',
      },
      'essentiel-plus': {
        nom: 'Essentiel+',
        prix: '14,99 €/mois',
        detail: 'Gros électroménager + TV.',
      },
      evolution: {
        nom: 'Évolution',
        prix: '16,99 €/mois',
        detail: 'Gros électroménager + petit électroménager + TV + son.',
      },
      integral: {
        nom: 'Intégral',
        prix: '21,99 €/mois',
        detail: 'Tout ça + photo et multimédia, hors smartphones.',
      },
    },
    engagement: 'Engagement 12 mois.',
    inclus: [
      'Réparation illimitée : déplacement, diagnostic, pièces et main-d’œuvre inclus.',
      'Entretien annuel de vos appareils.',
      'Assistance prioritaire.',
      'Livraison et installation standard offertes.',
      'Carte cadeau jusqu’à 100 % du prix d’achat si votre appareil est irréparable (jusqu’à 5 000 € par produit).',
      'Bonus réparation de 15 à 60 €.',
    ],
  },
  vie: {
    nom: 'Fnac Vie Digitale',
    base: { nom: 'Fnac Vie Digitale', prix: '9,99 €/mois', prixSansEngagement: '11,99 €/mois sans engagement' },
    perso: { nom: 'Fnac Vie Digitale 365 Personnel', prix: '19,99 €/mois', prixSansEngagement: '21,99 €/mois sans engagement' },
    famille: { nom: 'Fnac Vie Digitale 365 Famille', prix: '22,99 €/mois', prixSansEngagement: '24,99 €/mois sans engagement' },
    annuel: 'Offres annuelles à confirmer en magasin : base 99 €/an, 365 Personnel 199 €/an, 365 Famille 229 €/an.',
    inclusBase: [
      'Ma Protection by F-Secure jusqu’à 10 appareils : antivirus, anti-phishing, VPN, gestionnaire de mots de passe, protection identité et bancaire, contrôle parental.',
      'Experts Labo Fnac sur rendez-vous.',
      'Fnac+ inclus pendant toute la durée de l’abonnement.',
    ],
  },
};

export const QUESTIONS = [
  {
    id: 'preoccupation',
    titre: 'Qu’est-ce qui vous préoccupe le plus ?',
    indice: 'Choisissez la réponse la plus proche de votre situation.',
    multiple: false,
    options: [
      { id: 'panne', label: 'Une panne d’appareil', sub: 'Machine à laver, TV, frigo… une panne, ça coûte cher à réparer.', icon: 'i-wrench' },
      { id: 'proteger', label: 'Protéger mon ordinateur et mon téléphone', sub: 'Virus, arnaques, mots de passe…', icon: 'i-shield' },
      { id: 'aide', label: 'Être aidé pour le numérique au quotidien', sub: 'Un expert qui m’explique, en magasin ou à distance.', icon: 'i-users' },
    ],
  },
  {
    id: 'appareils',
    titre: 'Quels appareils avez-vous à la maison ?',
    indice: 'Vous pouvez en choisir plusieurs. Touchez pour cocher, touchez encore pour décocher.',
    multiple: true,
    options: [
      { id: 'gros', label: 'Gros électroménager', sub: 'Machine à laver, frigo, four, lave-vaisselle.', icon: 'i-washer' },
      { id: 'tv', label: 'TV et son', sub: 'Téléviseur, barre de son, enceintes.', icon: 'i-tv' },
      { id: 'petit', label: 'Petit électroménager', sub: 'Aspirateur, cafetière, robot…', icon: 'i-wrench' },
      { id: 'photo', label: 'Photo et multimédia', sub: 'Appareil photo, console, ordinateur multimédia.', icon: 'i-laptop' },
      { id: 'ordi', label: 'Ordinateur et smartphone', sub: 'PC, Mac, tablette, téléphone.', icon: 'i-laptop' },
    ],
  },
  {
    id: 'bureautique',
    titre: 'Utilisez-vous Word, Excel, PowerPoint ou le stockage en ligne ?',
    indice: 'Par exemple pour écrire des documents, faire des tableaux ou garder des photos en ligne.',
    multiple: false,
    options: [
      { id: 'souvent', label: 'Oui, souvent', sub: 'Word, Excel, PowerPoint, stockage en ligne.', icon: 'i-doc' },
      { id: 'unpeu', label: 'Un peu', sub: 'De temps en temps.', icon: 'i-doc' },
      { id: 'non', label: 'Non, jamais', sub: 'Je ne m’en sers pas.', icon: 'i-doc' },
    ],
  },
  {
    id: 'foyer',
    titre: 'C’est pour vous seul ou pour toute la famille ?',
    indice: 'Certaines formules protègent jusqu’à 6 personnes.',
    multiple: false,
    options: [
      { id: 'seul', label: 'Pour moi seul', sub: '', icon: 'i-users' },
      { id: 'deux', label: 'Pour 2 personnes', sub: '', icon: 'i-users' },
      { id: 'famille', label: 'Pour toute la famille', sub: 'Jusqu’à 6 personnes avec la formule Famille.', icon: 'i-users' },
    ],
  },
  {
    id: 'budget',
    titre: 'Quel budget mensuel vous semble acceptable ?',
    indice: 'C’est juste pour vous orienter : on vous montrera toujours le prix exact.',
    multiple: false,
    options: [
      { id: 'moins12', label: 'Moins de 12 € par mois', sub: '', icon: 'i-check' },
      { id: '15-17', label: 'Autour de 15 à 17 € par mois', sub: '', icon: 'i-check' },
      { id: '20-23', label: 'Autour de 20 à 23 € par mois', sub: '', icon: 'i-check' },
    ],
  },
];

const LABELS_APPAREILS = {
  gros: 'gros électroménager',
  tv: 'TV',
  petit: 'petit électroménager',
  photo: 'photo et multimédia',
  ordi: 'ordinateur et smartphone',
};

/* ---------- Logique de recommandation (fonction pure, testable) ---------- */

export function calculerRecommandation(r) {
  const appareils = Array.isArray(r.appareils) ? r.appareils : [];
  const a = new Set(appareils);
  const aAppareil = ['gros', 'tv', 'petit', 'photo'].filter((x) => a.has(x));

  let scoreDarty = 0;
  let scoreVie = 0;
  if (r.preoccupation === 'panne') scoreDarty += 3;
  if (r.preoccupation === 'proteger') scoreVie += 3;
  if (r.preoccupation === 'aide') scoreVie += 2;
  scoreDarty += aAppareil.length;
  if (a.has('ordi')) scoreVie += 2;
  if (r.bureautique === 'souvent') scoreVie += 2;
  if (r.bureautique === 'unpeu') scoreVie += 1;
  if (r.foyer === 'famille') scoreVie += 1;

  // Formule Darty Max adaptée aux appareils déclarés.
  let dartyFormule = 'essentiel';
  if (a.has('photo') && (a.has('gros') || a.has('tv') || a.has('petit'))) dartyFormule = 'integral';
  else if (a.has('gros') && a.has('petit') && a.has('tv')) dartyFormule = 'evolution';
  else if (a.has('gros') && a.has('tv')) dartyFormule = 'essentiel-plus';
  const univers =
    LABELS_APPAREILS[aAppareil[0]] || 'gros électroménager';

  // Formule Fnac Vie Digitale adaptée à l'usage et au foyer.
  let vieFormule = 'base';
  if (r.foyer === 'famille') vieFormule = 'famille';
  else if (r.bureautique === 'souvent') vieFormule = 'perso';
  else if (r.bureautique === 'unpeu' && r.budget !== 'moins12') vieFormule = 'perso';

  let primaire = 'vie';
  if (scoreDarty > scoreVie) primaire = 'darty';
  else if (scoreDarty === scoreVie) primaire = r.preoccupation === 'panne' ? 'darty' : 'vie';

  // Budget : on signale quand la formule recommandée dépasse le budget choisi.
  const prixDarty = { essentiel: 11.99, 'essentiel-plus': 14.99, evolution: 16.99, integral: 21.99 }[dartyFormule];
  const prixVie = { base: 9.99, perso: 19.99, famille: 22.99 }[vieFormule];
  const budgetMax = { moins12: 12, '15-17': 17, '20-23': 23 }[r.budget] || 99;
  const prixPrimaire = primaire === 'darty' ? prixDarty : prixVie;
  const horsBudget = prixPrimaire > budgetMax;

  const pourquoi = [];
  if (primaire === 'darty') {
    pourquoi.push(
      `Si votre ${univers} tombe en panne, la réparation est illimitée : déplacement, diagnostic, pièces et main-d’œuvre inclus.`,
      'Pas de mauvaise surprise au moment de payer : la franchise de 49 € ne s’applique qu’à la première réparation d’un produit acheté ailleurs que chez Darty ou la Fnac, et après la souscription.',
      'Si votre appareil est irréparable, vous recevez une carte cadeau jusqu’à 100 % de son prix d’achat (jusqu’à 5 000 € par produit).',
      'Un entretien annuel est prévu, et vous êtes prioritaire pour l’assistance.',
    );
  } else if (vieFormule === 'base') {
    pourquoi.push(
      'Vos appareils sont protégés : antivirus, anti-phishing, VPN et gestionnaire de mots de passe avec Ma Protection by F-Secure, jusqu’à 10 appareils.',
      'Un expert du Labo Fnac vous aide sur rendez-vous quand vous êtes bloqué.',
      'Fnac+ est inclus pendant toute la durée de l’abonnement.',
      'Vous payez un petit prix chaque mois, sans avoir à y penser.',
    );
  } else if (vieFormule === 'perso') {
    pourquoi.push(
      'Vos appareils sont protégés : antivirus, anti-phishing, VPN et gestionnaire de mots de passe avec Ma Protection by F-Secure, jusqu’à 10 appareils.',
      'Microsoft 365 est inclus : Word, Excel, PowerPoint et 1 To de stockage OneDrive, sur 1 compte et jusqu’à 5 appareils en même temps.',
      'Copilot, l’assistant IA de Microsoft, est inclus pour vous aider à rédiger et à organiser.',
      'Un expert du Labo Fnac vous aide sur rendez-vous quand vous êtes bloqué.',
    );
  } else {
    pourquoi.push(
      'Toute la famille est protégée : antivirus, anti-phishing, VPN et gestionnaire de mots de passe avec Ma Protection by F-Secure, jusqu’à 10 appareils.',
      'Microsoft 365 est inclus pour jusqu’à 6 comptes : Word, Excel, PowerPoint et 1 To de stockage OneDrive par compte.',
      'Copilot, l’assistant IA de Microsoft, est inclus pour vous aider à rédiger et à organiser.',
      'Un expert du Labo Fnac vous aide sur rendez-vous quand vous êtes bloqué.',
    );
  }

  return {
    primaire,
    dartyFormule,
    vieFormule,
    univers,
    scoreDarty,
    scoreVie,
    horsBudget,
    pourquoi,
  };
}

/* ---------- Fiches argumentaires ---------- */

export const FICHES = {
  darty: {
    titre: 'À quoi sert Darty Max ?',
    prix: 'À partir de 11,99 €/mois — engagement 12 mois.',
    sert: 'Darty Max sert à ne plus avoir peur de la panne. Quand un de vos appareils couverts tombe en panne, Darty s’occupe de le réparer, sans que vous ayez à chercher un réparateur, à comparer des devis ou à payer une grosse facture d’un coup.',
    pourQui: 'Pour les personnes qui ont des appareils à la maison — machine à laver, frigo, TV, aspirateur, appareil photo — et qui veulent être tranquilles si l’un d’eux tombe en panne.',
    inclus: SERVICES.darty.inclus,
    nonInclus: [
      'La protection antivirus et Microsoft 365 : ce n’est pas Darty Max, c’est Fnac Vie Digitale.',
      'Les smartphones ne sont pas couverts par la formule Intégral.',
      'La franchise de 49 € s’applique uniquement à la première réparation d’un produit acheté ailleurs que chez Darty ou la Fnac, et après la souscription.',
    ],
    tableau: [
      ['Essentiel', '11,99 €/mois', '1 univers au choix : gros électroménager, multimédia ou petit électroménager'],
      ['Essentiel+', '14,99 €/mois', 'Gros électroménager + TV'],
      ['Évolution', '16,99 €/mois', 'Gros électroménager + petit électroménager + TV + son'],
      ['Intégral', '21,99 €/mois', 'Tout ça + photo et multimédia, hors smartphones'],
    ],
    note: 'Engagement 12 mois pour toutes les formules. Carte cadeau jusqu’à 100 % du prix d’achat si l’appareil est irréparable (jusqu’à 5 000 € par produit). Bonus réparation de 15 à 60 €.',
  },
  vie: {
    titre: 'À quoi sert Fnac Vie Digitale seul ?',
    prix: '9,99 €/mois avec engagement 12 mois — 11,99 €/mois sans engagement.',
    sert: 'Fnac Vie Digitale seul sert à protéger votre vie numérique : votre ordinateur, votre téléphone et vos données. Il vous protège contre les virus et les arnaques en ligne, il garde vos mots de passe en sécurité, et il vous donne un expert à appeler quand vous êtes bloqué.',
    pourQui: 'Pour les personnes qui utilisent un ordinateur ou un téléphone tous les jours, qui reçoivent des messages suspects, ou qui aimeraient avoir quelqu’un à appeler quand quelque chose ne marche plus.',
    inclus: SERVICES.vie.inclusBase,
    nonInclus: [
      'Microsoft 365 (Word, Excel, PowerPoint, OneDrive) : il faut la formule 365.',
      'Copilot, l’assistant IA de Microsoft : il faut la formule 365.',
      'La réparation de vos appareils électroménagers : c’est Darty Max.',
    ],
    tableau: null,
    note: 'Offre annuelle à confirmer en magasin : 99 €/an (conditions générales de juin 2025, non reprises sur la page officielle de décembre 2026).',
  },
  vie365: {
    titre: 'À quoi sert Fnac Vie Digitale 365 ?',
    prix: '365 Personnel : 19,99 €/mois avec engagement (21,99 € sans). 365 Famille : 22,99 €/mois avec engagement (24,99 € sans).',
    sert: 'Fnac Vie Digitale 365, c’est la formule de base — protection, experts Labo Fnac, Fnac+ — plus Microsoft 365 et Copilot. Vous pouvez écrire vos documents, faire vos tableaux, garder vos photos en ligne, et vous faire aider par une intelligence artificielle, sur votre ordinateur comme sur votre téléphone.',
    pourQui: 'Pour les personnes qui utilisent souvent Word, Excel ou PowerPoint, qui veulent garder leurs fichiers en ligne, ou pour une famille qui veut partager ces outils : jusqu’à 6 comptes avec la formule Famille.',
    inclus: [
      ...SERVICES.vie.inclusBase,
      'Microsoft 365 : Word, Excel, PowerPoint et 1 To de stockage OneDrive — 1 compte et jusqu’à 5 appareils en même temps (Personnel), jusqu’à 6 comptes et 1 To par compte (Famille).',
      'Copilot, l’assistant IA de Microsoft.',
    ],
    nonInclus: [
      'La réparation de vos appareils électroménagers : c’est Darty Max.',
      'Les smartphones ne sont pas couverts par Darty Max Intégral — mais ce n’est pas le même service.',
    ],
    tableau: [
      ['365 Personnel', '19,99 €/mois avec engagement', 'Microsoft 365 : 1 compte, 1 To OneDrive, jusqu’à 5 appareils en même temps'],
      ['365 Famille', '22,99 €/mois avec engagement', 'Microsoft 365 : jusqu’à 6 comptes, 1 To par compte, 5 appareils en même temps par membre'],
    ],
    note: 'Offres annuelles à confirmer en magasin : 365 Personnel 199 €/an, 365 Famille 229 €/an (conditions générales de juin 2025, non reprises sur la page officielle de décembre 2026).',
  },
};

/* ---------- Application (navigateur uniquement) ---------- */

const IDLE_DELAY_MS = 90 * 1000;
const state = { reponses: {}, etape: 0, fiche: null, derniereReco: null };
let idleTimer = null;

function $(id) { return document.getElementById(id); }

function afficherEcran(id) {
  ['screen-home', 'screen-quiz', 'screen-result', 'screen-fiche'].forEach((s) => {
    $(s).hidden = s !== id;
  });
}

function entrerApplication() {
  document.body.classList.remove('is-idle');
  document.body.classList.add('is-app');
  $('appScreen').inert = false;
  afficherEcran('screen-home');
  relancerMinuteur();
}

function retournerAccueil() {
  state.reponses = {};
  state.etape = 0;
  state.derniereReco = null;
  document.body.classList.add('is-idle');
  document.body.classList.remove('is-app');
  $('appScreen').inert = true;
  $('vendorModal').hidden = true;
}

function relancerMinuteur() {
  clearTimeout(idleTimer);
  if (!document.body.classList.contains('is-app')) return;
  idleTimer = setTimeout(retournerAccueil, IDLE_DELAY_MS);
}

function demarrerQuiz() {
  state.reponses = {};
  state.etape = 0;
  afficherEcran('screen-quiz');
  afficherQuestion();
  relancerMinuteur();
}

function afficherQuestion() {
  const q = QUESTIONS[state.etape];
  $('quizStepLabel').textContent = `Question ${state.etape + 1} sur ${QUESTIONS.length}`;
  $('quizProgress').setAttribute('aria-valuenow', String(state.etape + 1));
  $('quizProgressFill').style.width = `${((state.etape + 1) / QUESTIONS.length) * 100}%`;
  $('quizQuestion').textContent = q.titre;
  $('quizHint').textContent = q.indice;
  $('quizBackBtn').style.visibility = state.etape === 0 ? 'hidden' : 'visible';
  $('quizNextBtn').hidden = !q.multiple;

  const box = $('quizAnswers');
  box.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn';
    btn.setAttribute('aria-pressed', 'false');
    const selection = q.multiple
      ? (state.reponses[q.id] || [])
      : state.reponses[q.id] ? [state.reponses[q.id]] : [];
    if (selection.includes(opt.id)) {
      btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed', 'true');
    }
    btn.innerHTML =
      `<svg aria-hidden="true"><use href="#${opt.icon}"/></svg>` +
      `<span>${opt.label}${opt.sub ? `<small>${opt.sub}</small>` : ''}</span>` +
      `<span class="answer-check"><svg aria-hidden="true"><use href="#i-check"/></svg></span>`;
    btn.addEventListener('click', () => choisirReponse(q, opt, btn));
    box.appendChild(btn);
  });
  relancerMinuteur();
}

function choisirReponse(q, opt, btn) {
  if (q.multiple) {
    const sel = new Set(state.reponses[q.id] || []);
    if (sel.has(opt.id)) sel.delete(opt.id);
    else sel.add(opt.id);
    state.reponses[q.id] = [...sel];
    btn.classList.toggle('is-selected', sel.has(opt.id));
    btn.setAttribute('aria-pressed', String(sel.has(opt.id)));
    $('quizNextBtn').hidden = sel.size === 0;
  } else {
    state.reponses[q.id] = opt.id;
    if (state.etape < QUESTIONS.length - 1) {
      state.etape += 1;
      afficherQuestion();
    } else {
      afficherResultat();
    }
  }
  relancerMinuteur();
}

function afficherResultat() {
  const reco = calculerRecommandation(state.reponses);
  state.derniereReco = reco;
  const autre = reco.primaire === 'darty' ? 'vie' : 'darty';

  if (reco.primaire === 'darty') {
    const f = SERVICES.darty.formules[reco.dartyFormule];
    $('recoBadge').textContent = 'Darty Max';
    $('resultTitle').textContent = `Darty Max ${f.nom} est fait pour vous`;
    $('resultIntro').textContent = 'Vous avez des appareils à protéger contre la panne : voici la formule qui couvre ce que vous avez à la maison.';
    $('recoName').textContent = `Darty Max ${f.nom}`;
    $('recoPrice').textContent = f.prix;
    $('recoPriceNote').textContent = `${SERVICES.darty.engagement} ${f.detail}`;
    $('recoIncluded').innerHTML = SERVICES.darty.inclus.map((x) => `<li>${x}</li>`).join('');
    $('recoNotice').textContent = reco.horsBudget
      ? 'Cette formule dépasse un peu le budget que vous avez indiqué : si vous préférez rester en dessous de votre budget, la formule Essentiel à 11,99 €/mois couvre déjà 1 univers au choix. Demandez à un vendeur, il vous aidera à choisir.'
      : 'Franchise de 49 € uniquement à la première réparation d’un produit acheté ailleurs que chez Darty ou la Fnac, et après la souscription.';
    $('otherServiceBtn').textContent = 'Voir aussi Fnac Vie Digitale';
    $('resultFicheBtn').dataset.fiche = 'darty';
  } else {
    const f = reco.vieFormule === 'base' ? SERVICES.vie.base : SERVICES.vie[reco.vieFormule];
    $('recoBadge').textContent = 'Fnac Vie Digitale';
    $('resultTitle').textContent = `${f.nom} est fait pour vous`;
    $('resultIntro').textContent = reco.vieFormule === 'base'
      ? 'Vous voulez être protégé et aidé au quotidien, sans payer pour des outils que vous n’utilisez pas.'
      : 'Vous utilisez les outils Microsoft et vous voulez les partager : voici la formule 365 faite pour vous.';
    $('recoName').textContent = f.nom;
    $('recoPrice').textContent = f.prix;
    $('recoPriceNote').textContent = `avec engagement 12 mois — ${f.prixSansEngagement}.`;
    const inclus = [...SERVICES.vie.inclusBase];
    if (reco.vieFormule === 'perso') {
      inclus.push('Microsoft 365 : Word, Excel, PowerPoint et 1 To de stockage OneDrive, sur 1 compte et jusqu’à 5 appareils en même temps.', 'Copilot, l’assistant IA de Microsoft.');
    }
    if (reco.vieFormule === 'famille') {
      inclus.push('Microsoft 365 : jusqu’à 6 comptes, 1 To de stockage OneDrive par compte, 5 appareils en même temps par membre.', 'Copilot, l’assistant IA de Microsoft.');
    }
    $('recoIncluded').innerHTML = inclus.map((x) => `<li>${x}</li>`).join('');
    $('recoNotice').textContent = reco.horsBudget
      ? 'Cette formule dépasse un peu le budget que vous avez indiqué : la formule de base à 9,99 €/mois avec engagement vous protège déjà, sans Microsoft 365. Demandez à un vendeur, il vous aidera à choisir.'
      : `${SERVICES.vie.annuel} À confirmer en magasin.`;
    $('otherServiceBtn').textContent = 'Voir aussi Darty Max';
    $('resultFicheBtn').dataset.fiche = reco.vieFormule === 'base' ? 'vie' : 'vie365';
  }

  $('recoWhy').innerHTML = reco.pourquoi.map((x) => `<li>${x}</li>`).join('');
  $('otherServiceBtn').dataset.fiche = autre === 'darty' ? 'darty' : (reco.vieFormule === 'base' ? 'vie' : 'vie365');
  afficherEcran('screen-result');
  relancerMinuteur();
}

function afficherFiche(id) {
  const fiche = FICHES[id];
  if (!fiche) return;
  state.fiche = id;
  const tableau = fiche.tableau
    ? `<h2>Les formules et les prix</h2><table><thead><tr><th>Formule</th><th>Prix</th><th>Ce qui est couvert</th></tr></thead><tbody>${fiche.tableau.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`
    : '';
  $('ficheContent').innerHTML =
    `<h1>${fiche.titre}</h1>` +
    `<p class="fiche-price">${fiche.prix}</p>` +
    `<h2>À quoi ça sert ?</h2><p>${fiche.sert}</p>` +
    `<h2>Pour qui ?</h2><p>${fiche.pourQui}</p>` +
    `<h2>Ce qui est inclus</h2><ul>${fiche.inclus.map((x) => `<li>${x}</li>`).join('')}</ul>` +
    `<h2>Ce qui n’est pas inclus</h2><ul>${fiche.nonInclus.map((x) => `<li>${x}</li>`).join('')}</ul>` +
    tableau +
    `<p class="fiche-note">${fiche.note}</p>` +
    `<div class="fiche-cta"><button type="button" class="btn btn-dark btn-big" id="ficheQuizBtn">Trouver le service fait pour moi</button>` +
    `<button type="button" class="btn btn-ghost btn-big" id="ficheVendorBtn">Appeler un vendeur</button></div>`;
  $('ficheQuizBtn').addEventListener('click', demarrerQuiz);
  $('ficheVendorBtn').addEventListener('click', ouvrirVendeur);
  afficherEcran('screen-fiche');
  relancerMinuteur();
}

function ouvrirVendeur() {
  $('vendorModal').hidden = false;
  $('vendorCloseBtn').focus();
}

function fermerVendeur() {
  $('vendorModal').hidden = true;
  relancerMinuteur();
}

/* ---------- Branchements (navigateur uniquement) ---------- */

function init() {
    $('startQuizBtn').addEventListener('click', (e) => { e.stopPropagation(); entrerApplication(); demarrerQuiz(); });
    $('homeQuizBtn').addEventListener('click', demarrerQuiz);
    $('homeBtn').addEventListener('click', () => { afficherEcran('screen-home'); relancerMinuteur(); });
    $('vendorBtn').addEventListener('click', ouvrirVendeur);
    $('vendorCloseBtn').addEventListener('click', fermerVendeur);
    $('vendorModal').addEventListener('click', (e) => { if (e.target === $('vendorModal')) fermerVendeur(); });
    $('quizBackBtn').addEventListener('click', () => {
      if (state.etape === 0) { afficherEcran('screen-home'); return; }
      state.etape -= 1;
      afficherQuestion();
    });
    $('quizNextBtn').addEventListener('click', () => {
      if (state.etape < QUESTIONS.length - 1) { state.etape += 1; afficherQuestion(); }
      else afficherResultat();
    });
    $('restartBtn').addEventListener('click', demarrerQuiz);
    $('resultFicheBtn').addEventListener('click', (e) => afficherFiche(e.currentTarget.dataset.fiche));
    $('otherServiceBtn').addEventListener('click', (e) => afficherFiche(e.currentTarget.dataset.fiche));
    $('ficheBackBtn').addEventListener('click', () => {
      if (state.derniereReco) afficherEcran('screen-result');
      else afficherEcran('screen-home');
      relancerMinuteur();
    });
    document.querySelectorAll('[data-fiche]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        entrerApplication();
        afficherFiche(btn.dataset.fiche);
      });
    });
    // Toucher n'importe où sur l'écran de veille ouvre l'accueil.
    $('idleScreen').addEventListener('click', (e) => {
      if (!e.target.closest('button')) entrerApplication();
    });
    // Toute interaction relance le minuteur de 90 s.
    ['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
      document.addEventListener(evt, relancerMinuteur, { passive: true });
    });
}

if (typeof document !== 'undefined') {
  // Les scripts module s'exécutent normalement avant DOMContentLoaded,
  // mais si le document est déjà chargé (cache, rechargement), on
  // initialise quand même au lieu d'attendre un événement déjà passé.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
