# Carrosserie Paris Car

Projet de refonte du site de Carrosserie Paris Car, 57 rue Thiers à Boulogne-Billancourt.

**Ce n'est pas encore le site officiel.** Le contenu attend la relecture de l'atelier. Les moteurs de recherche sont tenus à l'écart tant que `indexable` vaut `false` dans `src/data/site.ts`.

## Lancer le site

Il faut Node 22 et pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # version de production dans dist/
pnpm preview    # voir cette version
pnpm check      # vérifier les types
```

## Où modifier quoi

| Pour changer | Fichier |
|---|---|
| Téléphone, e-mail, horaires, adresse, note et avis sur Google, mentions légales | `src/data/site.ts` |
| Le temps de réponse, sous le bouton d'envoi | `reply` dans `src/data/site.ts`, rien ne s'affiche tant qu'il est vide |
| Les gens de l'atelier | `team` dans `src/data/site.ts`, et leur photo dans `src/assets/equipe/`, par exemple `bogdan.jpg`, en hauteur |
| Les prix de départ, à l'accueil, en haut des pages et dans leurs questions | `prices` dans `src/data/site.ts` |
| Les avis montrés à l'accueil | `home: true` dans `google.quotes`, `src/data/site.ts` |
| Les neuf services, leurs textes et leurs questions | `src/data/services.ts` |
| La page en anglais | `src/data/en.ts` |
| Les mots de l'interface, en français et en anglais | `src/data/ui.ts` |
| Les villes voisines et leur distance | `near` dans `src/data/site.ts` |
| Ce que lisent les moteurs (données structurées) | `src/data/schema.ts` |
| L'image de chaque service | `cover` dans `src/data/services.ts`, et trois cadrages dans `src/assets/services/` |
| Les images à comparer, sur les pages carrosserie et rayures | `shots` dans `src/data/services.ts`, et `src/assets/services/` |
| La façade de l'atelier, dans le coin du plan | `src/assets/lieu/facade.jpg` |
| Les réparations avant et après, et la place des cercles | `src/data/pairs.ts` et `src/assets/photos/` |
| Le questionnaire des bosses, des chocs et des rayures | `src/data/checker.ts`, et `checker-en.ts` en anglais |
| Celui du pare-brise | `src/data/glass.ts` |
| Ceux du nettoyage et du retour de location | `src/data/cleaning.ts` |
| Le QR code des questionnaires, sans dépendance | `src/lib/qr.ts` |
| Couleurs, espacements, polices | `src/styles/tokens.css` |
| Ce qui s'imprime | `src/styles/print.css` |
| Le reflet de l'accueil | `src/scripts/reflection.ts` (dessin) et `src/scripts/scene.ts` (mouvement) |
| La bosse de la page introuvable | `src/scripts/stubborn.ts` |
| Au bout de combien de temps le reflet se pose | `src/scripts/calm.ts` |
| La fluidité sur un appareil lent | `src/scripts/pace.ts` |

Le produit est décrit dans `PRODUCT.md`, l'identité visuelle dans `DESIGN.md`.

## Mesure d'audience

Vercel Web Analytics, sans cookie et sans dépendance ajoutée. Elle ne tourne que sur le site en ligne (`VERCEL_ENV=production`), jamais en local ni sur l'aperçu d'une pull request. Cinq gestes sont comptés en plus des pages vues, `Appel`, `SMS`, `E-mail`, `Itinéraire` et `Message copié` (`src/scripts/site.ts`). Les chiffres se lisent dans Vercel, onglet Analytics du projet. Le visiteur peut refuser depuis les mentions légales, partie « Vos données ».

## Avant la mise en ligne

1. Faire relire les textes et les faits par l'atelier. Trois d'abord, les prix de départ (`prices`, TVA comprise, et ce que chacun couvre), la règle « rien ne commence sans votre accord », et le devis gratuit alors que le diagnostic est payant.
2. Compléter `legal.mediator` dans `src/data/site.ts`, le médiateur de la consommation. Sans lui, la construction refuse `indexable: true`. Vérifier que quelqu'un relève l'adresse e-mail affichée, c'est aussi celle des demandes sur les données personnelles. Donner le temps de réponse à un message (`reply`). Faire valider `team` par les personnes nommées, avec une photo de chacune au travail.
3. Demander leur accord aux clients cités dans `google.quotes`, en répondant à leur avis sur Google. Google l'exige pour reprendre un avis sur un site. Relire la note, le nombre d'avis et leur date le jour même, et ajouter le logo officiel de Google.
4. Remplacer les photos par les originaux en pleine définition, sous les mêmes noms. Remplacer les visuels générés par de vraies photos dès que l'atelier en a de ces travaux, et retirer `made` de leur ligne, le pied de page et les mentions légales suivent. Tant qu'il en reste, vérifier que la mention en pied de page suffit. Depuis le 2 août 2026, le règlement européen sur l'IA demande une mention claire quand une image peut passer pour une vraie photo.
5. Passer `indexable` à `true`.
6. Dans Vercel, ajouter `paris-car.com` au projet et y renvoyer `www.paris-car.com`, puis changer les DNS chez le vendeur du domaine. Vercel passe tout seul de `http` à `https`. L'ancienne page `/mentionslgales` renvoie déjà vers la nouvelle, comme les deux pages de service qui ont été partagées en deux (`vercel.json`).
7. Déclarer le site dans Google Search Console et y envoyer `sitemap-index.xml`.

## Aperçu en ligne

Le repo est relié au projet `paris-car` sur Vercel. Chaque envoi sur `main` met l'aperçu à jour, et chaque pull request reçoit sa propre adresse. Tant que `indexable` vaut `false`, le pied de page annonce un aperçu et les moteurs n'indexent rien. Les adresses en `vercel.app` restent hors des moteurs même après la mise en ligne (`vercel.json`).

## Banc d'essai

`pnpm dev`, puis `/essais/pire/`, `/essais/vide/`, `/essais/un/` ou `/essais/beaucoup/`. Ces pages montrent les composants avec des données extrêmes. Elles n'existent qu'en développement.

## Licences

Photos, Carrosserie Paris Car, tous droits réservés. Douze images sont générées, sept images de service (`made: true` dans `src/data/services.ts`) et les cinq images à comparer (`shots`). Le pied de page et les mentions légales le disent. Plan, BD TOPO de l'IGN, Licence Ouverte 2.0. Police Mona Sans, SIL OFL 1.1 (texte dans `public/fonts`). Icônes Lucide, ISC. GSAP, licence standard de GreenSock.
