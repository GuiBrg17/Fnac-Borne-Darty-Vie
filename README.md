# Borne Darty Max & Fnac Vie Digitale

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
   vos appareils ? » + bouton « Trouver le service fait pour moi » et
   accès direct aux trois fiches.
2. **Questionnaire (5 questions, une par écran)** — barre de progression,
   bouton retour, réponses tactiles très grandes :
   1. Qu'est-ce qui vous préoccupe le plus ? (panne / protéger ordinateur
      et téléphone / aide pour le numérique)
   2. Quels appareils avez-vous à la maison ? (choix multiples : gros
      électroménager, TV/son, petit électroménager, photo/multimédia,
      ordinateur/smartphone)
   3. Utilisez-vous Word, Excel, PowerPoint ou le stockage en ligne ?
   4. Pour vous seul ou pour toute la famille ?
   5. Quel budget mensuel vous semble acceptable ?
3. **Recommandation** — le service qui correspond, son prix, la formule
   Darty Max adaptée si pertinent, et un argumentaire « Pourquoi vous en
   auriez besoin » en 4 points concrets, plus un bouton « Voir aussi
   l'autre service ».
4. **Trois fiches argumentaires**, accessibles depuis l'accueil et depuis
   la recommandation : « À quoi sert Darty Max ? », « À quoi sert Fnac Vie
   Digitale seul ? », « À quoi sert Fnac Vie Digitale 365 ? » — chacune
   avec : à quoi ça sert, pour qui, ce qui est inclus, ce qui n'est pas
   inclus, prix.
5. **Bouton « Appeler un vendeur »** visible partout (en-tête de
   l'application et fiches) : il affiche « Un vendeur arrive ! ».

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

## Mise en ligne (à faire par Guillaume)

Créer un nouveau dépôt GitHub (par exemple `Fnac-Borne-Darty-Vie`), y pousser
ces fichiers à la racine, puis les publier comme pour la borne Jeanne
(GitHub Pages / Cloudflare Pages). Penser à incrémenter `?v=1` dans
`index.html` à chaque mise à jour pour que les bornes rechargent les fichiers.
