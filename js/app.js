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
      'Alertes en cas de fuite de vos données : Ma Protection vous prévient dès qu’une violation vous concerne.',
      'Experts Labo Fnac sur rendez-vous.',
      'Fnac+ inclus pendant toute la durée de l’abonnement.',
    ],
  },
};

/* ---------- Les 2 parcours ----------
   La 1re question détermine le parcours : une cliente qui veut se
   protéger contre une panne ne suit QUE les questions Darty Max,
   une cliente qui veut protéger son numérique ne suit QUE les
   questions Fnac Vie. On ne demande jamais à une cliente Fnac Vie
   si elle a un frigo, ni l'inverse. */

export const QUESTION_DEPART =   {
    id: 'preoccupation',
    titre: 'Qu’est-ce qui vous préoccupe le plus ?',
    indice: 'Choisissez la réponse la plus proche de votre situation.',
    multiple: false,
    options: [
      { id: 'panne', label: 'Une panne d’appareil', sub: 'Machine à laver, TV, frigo… une panne, ça coûte cher à réparer.', icon: 'i-wrench' },
      { id: 'proteger', label: 'Protéger mon ordinateur et mon téléphone', sub: 'Virus, arnaques, mots de passe…', icon: 'i-shield' },
    ],
  }

export const PARCOURS_DARTY = [
  {
    id: 'appareils',
    titre: 'Quels appareils avez-vous à la maison ?',
    indice: 'Vous pouvez en choisir plusieurs. Touchez pour cocher, touchez encore pour décocher.',
    multiple: true,
    options: [
      { id: 'gros', label: 'Gros électroménager', sub: 'Machine à laver, frigo, four, lave-vaisselle.', icon: 'i-washer' },
      { id: 'tv', label: 'TV et son', sub: 'Téléviseur, barre de son, enceintes.', icon: 'i-tv' },
      { id: 'petit', label: 'Petit électroménager', sub: 'Aspirateur, cafetière, robot…', icon: 'i-wrench' },
      { id: 'ordi', label: 'Ordinateur', sub: 'Ordinateur portable ou de bureau, tablette.', icon: 'i-laptop' },
      { id: 'photo', label: 'Photo et multimédia', sub: 'Appareil photo, console de jeu, home cinéma.', icon: 'i-laptop' },
    ],
  },
  {
    id: 'pannes',
    titre: 'Un de vos appareils est-il déjà tombé en panne ?',
    indice: 'Darty Max sert justement à ne plus payer les pannes au coup par coup.',
    multiple: false,
    options: [
      { id: 'plusieurs', label: 'Oui, plusieurs fois', sub: 'Ça arrive régulièrement à la maison.', icon: 'i-wrench' },
      { id: 'une', label: 'Oui, une fois', sub: 'Une seule panne pour l’instant.', icon: 'i-wrench' },
      { id: 'jamais', label: 'Non, jamais', sub: 'Aucune panne jusqu’ici.', icon: 'i-check' },
    ],
  },
  {
    id: 'garantie',
    titre: 'Vos appareils sont-ils encore sous garantie ?',
    indice: 'Quand la garantie est finie, une panne est entièrement à votre charge.',
    multiple: false,
    options: [
      { id: 'non', label: 'Non, plus sous garantie', sub: 'La plupart de mes appareils ne sont plus garantis.', icon: 'i-wrench' },
      { id: 'certains', label: 'Certains seulement', sub: 'Quelques-uns sont encore garantis.', icon: 'i-wrench' },
      { id: 'oui', label: 'Oui, presque tous', sub: 'Mes appareils sont encore sous garantie.', icon: 'i-check' },
    ],
  },
  {
    id: 'age',
    titre: 'Vos appareils à la maison ont quel âge, en général ?',
    indice: 'Plus un appareil est âgé, plus le risque de panne augmente.',
    multiple: false,
    options: [
      { id: 'vieux', label: 'Plus de 5 ans', sub: 'La plupart ont plus de 5 ans.', icon: 'i-washer' },
      { id: 'moyen', label: 'Entre 2 et 5 ans', sub: 'Ni neufs, ni très vieux.', icon: 'i-washer' },
      { id: 'recent', label: 'Moins de 2 ans', sub: 'Presque tout est récent.', icon: 'i-check' },
    ],
  }
];

export const PARCOURS_VIE = [
  {
    id: 'arnaques',
    titre: 'Avez-vous déjà reçu un message ou un appel suspect ?',
    indice: 'Arnaque, faux conseiller, faux colis à livrer…',
    multiple: false,
    options: [
      { id: 'plusieurs', label: 'Oui, plusieurs fois', sub: 'Ça m’arrive régulièrement.', icon: 'i-shield' },
      { id: 'une', label: 'Oui, une fois', sub: 'Une seule fois pour l’instant.', icon: 'i-shield' },
      { id: 'jamais', label: 'Non, jamais', sub: 'Je n’en ai jamais reçu.', icon: 'i-check' },
    ],
  },
  {
    id: 'bloque',
    titre: 'Vous arrive-t-il d’être bloqué avec votre ordinateur ou votre téléphone ?',
    indice: 'Un message d’erreur, une mise à jour, quelque chose qui ne marche plus…',
    multiple: false,
    options: [
      { id: 'souvent', label: 'Oui, souvent', sub: 'Ça m’arrive régulièrement.', icon: 'i-users' },
      { id: 'parfois', label: 'Parfois', sub: 'De temps en temps.', icon: 'i-users' },
      { id: 'jamais', label: 'Non, jamais', sub: 'Je me débrouille toujours seul.', icon: 'i-check' },
    ],
  },
  {
    id: 'motsdepasse',
    titre: 'Pour vos comptes en ligne, vous utilisez…',
    indice: 'Mail, banque, réseaux sociaux, achats en ligne…',
    multiple: false,
    options: [
      { id: 'meme', label: 'Le même mot de passe presque partout', sub: 'C’est plus simple à retenir.', icon: 'i-shield' },
      { id: 'quelques', label: 'Quelques mots de passe différents', sub: 'J’en ai 2 ou 3 que je réutilise.', icon: 'i-shield' },
      { id: 'differents', label: 'Un mot de passe différent par compte', sub: 'Ou un gestionnaire de mots de passe.', icon: 'i-check' },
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

];

// Liste plate de toutes les questions (pour les tests et références).
export const QUESTIONS = [QUESTION_DEPART, ...PARCOURS_DARTY, ...PARCOURS_VIE];

/** Le parcours suivi, selon la réponse à la 1re question. */
export function parcoursPour(reponses) {
  const suite = reponses.preoccupation === 'panne' ? PARCOURS_DARTY : PARCOURS_VIE;
  return [QUESTION_DEPART, ...suite];
}

const LABELS_APPAREILS = {
  gros: 'gros électroménager',
  tv: 'TV',
  petit: 'petit électroménager',
  ordi: 'ordinateur',
  photo: 'photo et multimédia',
};

/* ---------- Logique de recommandation (fonction pure, testable) ---------- */

export function calculerRecommandation(r) {
  const appareils = Array.isArray(r.appareils) ? r.appareils : [];
  const a = new Set(appareils);
  const aAppareil = ['gros', 'tv', 'petit', 'ordi', 'photo'].filter((x) => a.has(x));

  let scoreDarty = 0;
  let scoreVie = 0;
  if (r.preoccupation === 'panne') scoreDarty += 3;
  if (r.preoccupation === 'proteger') scoreVie += 3;
  scoreDarty += aAppareil.length;
  // Questions centrées Darty Max : pannes, garantie, âge des appareils.
  if (r.pannes === 'plusieurs') scoreDarty += 2;
  if (r.pannes === 'une') scoreDarty += 1;
  if (r.garantie === 'non') scoreDarty += 2;
  if (r.garantie === 'certains') scoreDarty += 1;
  if (r.age === 'vieux') scoreDarty += 2;
  if (r.age === 'moyen') scoreDarty += 1;
  // Questions centrées Fnac Vie Digitale : arnaques, blocages, mots de passe.
  if (r.arnaques === 'plusieurs') scoreVie += 2;
  if (r.arnaques === 'une') scoreVie += 1;
  if (r.bloque === 'souvent') scoreVie += 2;
  if (r.bloque === 'parfois') scoreVie += 1;
  if (r.motsdepasse === 'meme') scoreVie += 2;
  if (r.motsdepasse === 'quelques') scoreVie += 1;
  if (r.bureautique === 'souvent') scoreVie += 2;
  if (r.bureautique === 'unpeu') scoreVie += 1;
  if (r.foyer === 'famille') scoreVie += 1;

  // Formule Darty Max adaptée aux appareils déclarés.
  let dartyFormule = 'essentiel';
  if ((a.has('photo') || a.has('ordi')) && (a.has('gros') || a.has('tv') || a.has('petit') || (a.has('photo') && a.has('ordi')))) dartyFormule = 'integral';
  else if (a.has('gros') && a.has('petit') && a.has('tv')) dartyFormule = 'evolution';
  else if (a.has('gros') && a.has('tv')) dartyFormule = 'essentiel-plus';
  const univers =
    LABELS_APPAREILS[aAppareil[0]] || 'gros électroménager';

  // Formule Fnac Vie Digitale adaptée à l'usage et au foyer.
  // Sans question budget : on recommande la formule qui correspond
  // à l'usage déclaré, et on montre toujours son prix exact à la fin.
  let vieFormule = 'base';
  if (r.foyer === 'famille') vieFormule = 'famille';
  else if (r.bureautique === 'souvent') vieFormule = 'perso';

  // Le service est déterminé par le parcours suivi : la 1re question
  // a déjà tranché entre Darty Max (panne) et Fnac Vie (protection).
  // Les scores ne servent plus qu'à titre indicatif.
  const primaire = r.preoccupation === 'panne' ? 'darty' : 'vie';

  const pourquoi = [];
  // Un point personnalisé, lié à ce que la cliente a répondu.
  if (primaire === 'darty' && r.pannes === 'plusieurs') {
    pourquoi.push('Vous avez déjà connu plusieurs pannes : avec Darty Max, la prochaine ne vous coûtera rien de plus que l’abonnement.');
  } else if (primaire === 'darty' && r.garantie === 'non') {
    pourquoi.push('Vos appareils ne sont plus sous garantie : c’est justement là que Darty Max prend le relais.');
  } else if (primaire === 'vie' && r.arnaques === 'plusieurs') {
    pourquoi.push('Vous avez déjà reçu plusieurs messages suspects : Ma Protection bloque les arnaques avant que vous cliquiez dessus.');
  } else if (primaire === 'vie' && r.motsdepasse === 'meme') {
    pourquoi.push('Avec le même mot de passe presque partout, un seul piratage suffit : le gestionnaire de mots de passe inclus vous en crée un différent par compte.');
  }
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
    pourquoi,
  };
}

/* ---------- Explication du service ----------
   Il n'y a plus de fiches séparées : l'explication du service
   recommandé (à quoi ça sert, pourquoi, ce qui est inclus, prix)
   est affichée uniquement à la fin, sur l'écran de recommandation. */

/* ---------- Application (navigateur uniquement) ---------- */

const IDLE_DELAY_MS = 90 * 1000;
const state = { reponses: {}, etape: 0, parcours: [QUESTION_DEPART], derniereReco: null };
let idleTimer = null;

function $(id) { return document.getElementById(id); }

function afficherEcran(id) {
  ['screen-quiz', 'screen-result'].forEach((s) => {
    $(s).hidden = s !== id;
  });
}

function entrerApplication() {
  document.body.classList.remove('is-idle');
  document.body.classList.add('is-app');
  $('appScreen').inert = false;
  relancerMinuteur();
}

function retournerAccueil() {
  state.reponses = {};
  state.etape = 0;
  state.derniereReco = null;
  document.body.classList.add('is-idle');
  document.body.classList.remove('is-app');
  $('appScreen').inert = true;
}

function relancerMinuteur() {
  clearTimeout(idleTimer);
  if (!document.body.classList.contains('is-app')) return;
  idleTimer = setTimeout(retournerAccueil, IDLE_DELAY_MS);
}

function demarrerQuiz() {
  state.reponses = {};
  state.etape = 0;
  state.parcours = [QUESTION_DEPART];
  afficherEcran('screen-quiz');
  afficherQuestion();
  relancerMinuteur();
}

function afficherQuestion() {
  const q = state.parcours[state.etape];
  const total = state.parcours.length;
  $('quizProgress').setAttribute('aria-valuemax', String(total));
  $('quizProgress').setAttribute('aria-valuenow', String(state.etape + 1));
  $('quizProgressFill').style.width = `${((state.etape + 1) / total) * 100}%`;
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
    // Si la cliente change sa 1re réponse, on efface les réponses du
    // parcours précédent pour ne pas mélanger Darty Max et Fnac Vie.
    if (q.id === 'preoccupation' && state.reponses.preoccupation && state.reponses.preoccupation !== opt.id) {
      [...PARCOURS_DARTY, ...PARCOURS_VIE].forEach((qq) => { delete state.reponses[qq.id]; });
    }
    state.reponses[q.id] = opt.id;
    // Après la 1re question, on bascule sur le bon parcours.
    if (state.etape === 0) state.parcours = parcoursPour(state.reponses);
    if (state.etape < state.parcours.length - 1) {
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

  if (reco.primaire === 'darty') {
    const f = SERVICES.darty.formules[reco.dartyFormule];
    $('recoBadge').textContent = 'Darty Max';
    $('resultTitle').textContent = `Darty Max ${f.nom} est fait pour vous`;
    $('resultIntro').textContent = 'Vous avez des appareils à protéger contre la panne : voici la formule qui couvre ce que vous avez à la maison.';
    $('recoName').textContent = `Darty Max ${f.nom}`;
    $('recoPrice').textContent = f.prix;
    $('recoPriceNote').textContent = `${SERVICES.darty.engagement} ${f.detail}`;
    $('recoIncluded').innerHTML = SERVICES.darty.inclus.map((x) => `<li>${x}</li>`).join('');
    $('recoNotice').textContent = 'Franchise de 49 € uniquement à la première réparation d’un produit acheté ailleurs que chez Darty ou la Fnac, et après la souscription.';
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
    $('recoNotice').textContent = `${SERVICES.vie.annuel} À confirmer en magasin.`;
  }

  $('recoWhy').innerHTML = reco.pourquoi.map((x) => `<li>${x}</li>`).join('');
  // Test gratuit F-Secure « votre email a-t-il déjà fuité ? » :
  // uniquement sur la recommandation Fnac Vie, jamais côté Darty Max.
  $('fuiteTest').hidden = reco.primaire !== 'vie';
  afficherEcran('screen-result');
  relancerMinuteur();
}

/* ---------- Branchements (navigateur uniquement) ---------- */

function init() {
    $('startQuizBtn').addEventListener('click', (e) => { e.stopPropagation(); entrerApplication(); demarrerQuiz(); });
    $('homeBtn').addEventListener('click', () => { retournerAccueil(); });
    $('quizBackBtn').addEventListener('click', () => {
      if (state.etape === 0) { retournerAccueil(); return; }
      state.etape -= 1;
      afficherQuestion();
    });
    $('quizNextBtn').addEventListener('click', () => {
      if (state.etape < state.parcours.length - 1) { state.etape += 1; afficherQuestion(); }
      else afficherResultat();
    });
    $('restartBtn').addEventListener('click', demarrerQuiz);
    // Toucher n'importe où sur l'écran de veille lance directement
    // le questionnaire, une question par écran, jusqu'à la fin.
    $('idleScreen').addEventListener('click', (e) => {
      if (!e.target.closest('button')) { entrerApplication(); demarrerQuiz(); }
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
