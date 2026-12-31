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
| Téléphone, horaires, adresse, note et avis sur Google, mentions légales | `src/data/site.ts` |
| Les cinq services, leurs textes et leurs questions | `src/data/services.ts` |
| Les réparations avant et après, et la place des cercles | `src/data/pairs.ts` et `src/assets/photos/` |
| Le questionnaire des bosses et son message | `src/data/checker.ts` |
| Le questionnaire de la page nettoyage et son message | `src/data/cleaning.ts` |
| Le QR code des questionnaires, sans dépendance | `src/lib/qr.ts` |
| Couleurs, espacements, polices | `src/styles/tokens.css` |
| Le reflet de l'accueil | `src/scripts/reflection.ts` (dessin) et `src/scripts/scene.ts` (mouvement) |
| Les tôles des pages grêle et carrosserie | `src/scripts/panel.ts` |
| La bosse de la page introuvable | `src/scripts/stubborn.ts` |
| Au bout de combien de temps les tôles se posent | `src/scripts/calm.ts` |
| La fluidité sur un appareil lent | `src/scripts/pace.ts` |

Le produit est décrit dans `PRODUCT.md`, l'identité visuelle dans `DESIGN.md`.

## Avant la mise en ligne

1. Faire relire les textes et les faits par l'atelier.
2. Compléter `legal` dans `src/data/site.ts` (email, médiateur). Tant qu'il en manque un, la construction refuse `indexable: true`.
3. Demander leur accord aux clients cités dans `google.quotes`, en répondant à leur avis sur Google. Google l'exige pour reprendre un avis sur un site. Relire la note, le nombre d'avis et leur date le jour même, et ajouter le logo officiel de Google.
4. Remplacer les photos par les originaux en pleine définition, sous les mêmes noms. Remplacer les tôles dessinées des pages grêle, carrosserie et nettoyage si l'atelier a des photos de ces travaux.
5. Passer `indexable` à `true`.
6. Dans Vercel, ajouter `paris-car.com` au projet et y renvoyer `www.paris-car.com`, puis changer les DNS chez le vendeur du domaine. Vercel passe tout seul de `http` à `https`. L'ancienne page `/mentionslgales` renvoie déjà vers la nouvelle (`vercel.json`).
7. Déclarer le site dans Google Search Console et y envoyer `sitemap-index.xml`.

## Aperçu en ligne

Le repo est relié au projet `paris-car` sur Vercel. Chaque envoi sur `main` met l'aperçu à jour, et chaque pull request reçoit sa propre adresse. Tant que `indexable` vaut `false`, le pied de page annonce un aperçu et les moteurs n'indexent rien. Les adresses en `vercel.app` restent hors des moteurs même après la mise en ligne (`vercel.json`).

## Banc d'essai

`pnpm dev`, puis `/essais/pire/`, `/essais/vide/`, `/essais/un/` ou `/essais/beaucoup/`. Ces pages montrent les composants avec des données extrêmes. Elles n'existent qu'en développement.

## Licences

Photos, Carrosserie Paris Car, tous droits réservés. Plan, BD TOPO de l'IGN, Licence Ouverte 2.0. Police Mona Sans, SIL OFL 1.1 (texte dans `public/fonts`). Icônes Lucide, ISC. GSAP, licence standard de GreenSock.
