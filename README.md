# Borne Darty Max & Fnac Vie Digitale

**Site en ligne : https://guibrg17.github.io/Fnac-Borne-Darty-Vie/**

Site interactif pour tablette / borne en magasin — Fnac Jeanne d'Arc, Toulouse.
Inspiré de la borne d'accueil « Jeanne » (`Fnac-Borne`) : écran de veille,
grosses touches tactiles, jaune/noir Fnac, police Archivo, retour automatique
à l'accueil après 90 secondes d'inactivité.

## Lancer le site en local

Ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
cd site-source
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Aucune compilation, aucune dépendance à installer. La police Archivo est
chargée depuis Google Fonts, avec une police système en repli si la borne
est hors ligne. Aucune image : les icônes sont des SVG inline.

## Parcours

1. **Écran de veille / accueil** — « Bonjour ! Besoin d'aide pour protéger
   vos appareils ? » + bouton « Trouver le service fait pour moi ».
   Toucher l'écran lance directement le questionnaire.
2. **Questionnaire — 2 parcours, une question par écran.** La 1re question
   (« Qu'est-ce qui vous préoccupe le plus ? », 2 réponses : une panne,
   ou protéger son ordinateur et son téléphone) détermine le parcours, et
   ensuite on ne pose QUE les questions de ce service-là :
   - **Parcours Darty Max** (la cliente craint une panne) : quels appareils
     à la maison (choix multiples, dont Ordinateur — portable ou de bureau,
     tablette — mais pas de smartphone), un appareil est-il déjà tombé en panne ?,
     vos appareils sont-ils encore sous garantie ?, quel âge ont-ils ?
   - **Parcours Fnac Vie Digitale** (la cliente veut protéger son numérique) :
     message ou appel suspect reçu ?, bloqué avec son ordinateur ou téléphone ?,
     même mot de passe partout ?, Word / Excel / PowerPoint / stockage en ligne ?,
     pour vous seul ou toute la famille ?
   Parcours linéaire et dirigiste, sans question budget ni accès direct aux
   fiches. Barre de progression sans chiffre, bouton retour, réponses tactiles
   très grandes. Si la cliente revient en arrière et change sa 1re réponse,
   on bascule sur l'autre parcours et on efface les réponses de l'ancien.
3. **Recommandation (fin du parcours)** — le service qui correspond, son prix, la formule
   Darty Max adaptée si pertinent, et l'explication « Pourquoi vous en
   auriez besoin » en 4 points concrets, avec ce qui est inclus. C'est le
   seul endroit où le service est expliqué : pas d'autre service proposé,
   pas de fiche à consulter avant la fin.
4. **Plus de fiches séparées** : l'explication du service recommandé est intégrée à l'écran de recommandation final.
5. **Plus de bouton « Appeler un vendeur »** en haut du site (retiré à la demande de Guillaume en v5) : la cliente va jusqu'au bout du questionnaire, c'est le vendeur en magasin qui prend le relais à la fin.

## Prix et contenus (vérifiés le 9 décembre 2026, fnac.com et darty.com)

### Darty Max — engagement 12 mois

| Formule | Prix | Couverture |
|---|---|---|
| Essentiel | 11,99 €/mois | 1 univers au choix |
| Essentiel+ | 14,99 €/mois | Gros électroménager + TV |
| Évolution | 16,99 €/mois | Gros + petit électroménager + TV + son |
| Intégral | 21,99 €/mois | Tout ça + photo et multimédia, hors smartphones |

Réparation illimitée (déplacement, diagnostic, pièces, main-d'œuvre),
entretien annuel, assistance prioritaire, livraison et installation
standard offertes, carte cadeau jusqu'à 100 % du prix d'achat si
irréparable (max 5 000 € par produit), bonus réparation 15 à 60 €.
Franchise de 49 € uniquement à la première réparation d'un produit acheté
ailleurs que chez Darty/Fnac ET après la souscription.

### Fnac Vie Digitale

- **Base : 9,99 €/mois** avec engagement 12 mois, 11,99 €/mois sans
  engagement. Inclus : Ma Protection by F-Secure jusqu'à 10 appareils
  (antivirus, anti-phishing, VPN, gestionnaire de mots de passe,
  protection identité/bancaire, contrôle parental), experts Labo Fnac sur
  rendez-vous, Fnac+.
- **365 Personnel : 19,99 €/mois** avec engagement, 21,99 € sans. En plus
  de la base : Microsoft 365 (1 compte, 1 To OneDrive, jusqu'à 5 appareils
  simultanés) et Copilot.
- **365 Famille : 22,99 €/mois** avec engagement, 24,99 € sans. En plus
  de la base : Microsoft 365 jusqu'à 6 comptes, 1 To par compte,
  5 appareils simultanés par membre, et Copilot.

Offres annuelles affichées comme **« à confirmer en magasin »** : base
99 €/an, 365 Personnel 199 €/an, 365 Famille 229 €/an (conditions
générales de juin 2025, non reprises sur la page officielle de
décembre 2026).

**Fnac Vie Digitale PLUS n'est pas affiché** : prix non vérifié.

## Fichiers

- `index.html` — écrans de veille, d'accueil, questionnaire, recommandation, fiches, modale vendeur.
- `css/kiosk.css` — styles jaune/noir Fnac, responsive tablette/borne, boutons très grands.
- `js/app.js` — données vérifiées, logique de recommandation
  (`calculerRecommandation`, fonction pure exportée), navigation, minuteur
  d'inactivité de 90 s.

## Mise en ligne

Le site est publié avec GitHub Pages, à la racine de la branche `main` du dépôt
`GuiBrg17/Fnac-Borne-Darty-Vie` : https://guibrg17.github.io/Fnac-Borne-Darty-Vie/

Penser à incrémenter `?v=8` dans `index.html` à chaque mise à jour pour que
les bornes rechargent les fichiers. Version actuelle : v13 (écran de choix très minimaliste plein écran, façon sélection de personnage, séparé en diagonale : Darty Max sur fond rouge à gauche, Fnac Vie Digitale sur fond bleu à droite, fin liseré blanc entre les deux, logos officiels envoyés par Guillaume, détourés en fond transparent, intégrés en base64 dans index.html et présentés dans une carte blanche pour rester lisibles sur les fonds de couleur, juste le logo et une promesse ; toucher un côté lance directement le questionnaire de ce service ; test gratuit F-Secure « votre email a-t-il déjà fuité ? » intégré comme écran dans le parcours Fnac Vie après la question mots de passe, QR code vers https://idtheftscanner.f-secure.com/idp/77710, le client scanne avec son smartphone pendant que la borne l'attend, retour accueil repoussé à 3 minutes sur cet écran ; bloc QR conservé aussi sur l'écran de recommandation Fnac Vie).
