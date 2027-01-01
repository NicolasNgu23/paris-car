# Identité du site

## Concept

Trois directions étudiées, notées de 1 à 5 (originalité, adéquation, faisabilité, transposable, où moins vaut mieux).

| | Idée | Ancrage | Moment signature | Notes |
|---|---|---|---|---|
| A. La lampe | La page est la lampe du débosseleur. Ses bandes de lumière traversent le site et se tordent là où la tôle est enfoncée | La lampe à bandes, l'outil de lecture du métier, visible sur toutes les photos de l'atelier | On appuie sur la bosse, les lignes se redressent | 4 / 5 / 4 / 2 |
| B. La journée | Le site suit la lumière de l'atelier de 8 h 30 à 19 h 30 | L'ouverture sans pause | La lumière change avec l'heure réelle | 3 / 3 / 4 / 4 |
| C. Au plaisir de ne pas vous revoir | Un garage qui espère vous voir le moins possible | La façon dont l'atelier répond à ses clients | Le site vous dit au revoir | 4 / 4 / 5 / 3 |

**Retenue, A.** C'est la seule qui montre le savoir-faire. C donne la phrase de fin.

```
Idée             La lumière montre la bosse, puis montre qu'elle n'est plus là
Métaphore        La lampe à bandes et son reflet dans la tôle
Signature        Le panneau de l'accueil, qu'on redresse en appuyant ou en défilant
Émotion          Curiosité, puis soulagement
Verbe            Redresser
Capture          Le panneau bleu et ses lignes tordues sous le titre
```

## Couleurs

Relevées sur les photos de l'atelier, puis ajustées pour la lecture.

| Rôle | Nom | Valeur |
|---|---|---|
| Fond | lampe | `#F1F3F0` |
| Bandes et surfaces | lumière | `#FFFFFF` |
| Texte | tôle | `#0D0E12` |
| Texte secondaire | gris | `#555B64` |
| Accent unique | bleu carrosserie | `#0A3A78` |
| Fond sombre | bleu profond | `#02142B` |

L'accent sert aux actions, à la sélection et au focus, et aux étoiles et initiales des avis. Rien d'autre.

## Typographie

Mona Sans variable, une seule famille, deux largeurs. Large (112 à 116 %) pour les titres, comme les lettres chromées d'un modèle sur un coffre. Normale (100 %) pour lire. C'est l'axe de largeur qui a décidé du choix, il n'existe pas dans la plupart des polices courantes. Licence OFL, fichier dans `public/fonts`.

**Base 16 pour tout le site**, et non 14. Le visiteur lit debout, sur un téléphone, souvent dehors et pressé. Une base de 14 convient à une application qu'on utilise assis, pas à une vitrine. Les rapports ne changent pas, on multiplie par 1,5 pour monter et on divise par 1,2 pour descendre. Les tailles sont écrites en `rem`, elles suivent donc le réglage du visiteur, et chaque interligne tombe sur la grille de 4.

| Style | Taille sur interligne | Usage |
|---|---|---|
| `t-small` | 13/20 | étiquettes du plan, sujet et date d'un avis, mention sous les avis |
| corps, `t-prose` | 16/24 | textes, boutons, listes, questions au téléphone |
| `t-heading` | 24/32 | chapeaux, étapes, noms des services, textes sur fond sombre, questions à l'ordinateur |
| `t-title` | 36/40 | titres de section |
| `t-display` | 36 à 81 | titres de page. De 36 à 54 pour une grande section et la note sur Google |
| `t-hero` | 38 à 192 | accueil sur une ligne d'une marge à l'autre, 404 |

Deux styles par bloc au plus. Une troisième nuance passe par la graisse ou la couleur. Un titre se coupe en lignes équilibrées, et ce qui se lit d'un bloc, une adresse ou « à la teinte », reste collé par des espaces insécables. Avant le chargement de la police, deux replis calés sur ses mesures coupent les titres aux mêmes endroits, rien ne saute.

## Grille

12 colonnes, marge de 16 px sur téléphone et 40 px au-delà. Le texte ne commence que sur trois lignes, colonnes 1, 5 et 9. La partie avis fait exception, son titre, sa note et son lien sont centrés, mais ses trois cartes suivent ces colonnes. Une grille imbriquée garde la gouttière de la page, sinon le texte se décale de quelques pixels. Les bandes de lumière du fond suivent la même grille, deux colonnes par bande, et se prolongent dans le panneau. Tous les espacements sont des multiples de 4.

Entre deux sections, 128 px sur téléphone et 192 px au-delà. Les pages de service sont plus serrées, 96 et 128 px.

## Formes

Rayon de 16 px pour les surfaces, 8 px pour ce qu'elles contiennent et pour les boutons. Rayon intérieur = extérieur − marge, plancher à la moitié et à 6 px. Le bloc de résultat est déjà à 8 px, son message, son QR code et ses boutons sont donc à 6. Les bords sont des ombres d'un pixel, jamais des traits pleins.

## Composants

- **Tôle.** Le bleu, les tubes blancs et leur halo (`--tube`, `--glow`). Sur l'accueil elle porte la bosse, en pied de page elle est redressée. Le site s'ouvre sur un défaut et se ferme sur des lignes droites.
- **Avant et après** (`PairPhotos`). Deux photos de l'atelier. Le même cercle au marqueur montre la bosse, puis le même endroit redressé. La seconde photo est agrandie jusqu'à l'échelle de la première, les deux cercles ont donc la même taille et la même place. Sur téléphone, une photo passe sous l'autre dans la galerie, sinon la bosse ne se voit plus.
- **Images des services.** Une seule image par service, la même dans la liste de l'accueil et en haut de sa page. Les neuf semblent prises le même soir, dans le même atelier, sur la même voiture bleu nuit. On doit reconnaître le service sans lire son nom.
  - Avant de choisir une image, trois questions. Que doit-elle montrer, que montre vraiment la photo qu'on a, l'écart est-il acceptable. Une vraie photo passe toujours devant une image générée, à condition de montrer le service et d'être nette.
  - Un seul sujet, à bout de bras, qui remplit les deux tiers du cadre. Un défaut ou un geste. Fond anthracite et rangé, lumière blanche et froide, une touche d'ambre qui vient de la lampe. Ni marque, ni plaque, ni visage, ni texte lisible. Un pneu neuf garde le nom de sa marque, c'est une vraie photo.
  - Trois cadrages par image, portrait pour la liste à l'ordinateur, large pour le haut de la page, carré de 104 px au téléphone. Le sujet reste au centre des trois.
  - Même réglage de lumière pour toutes. Les couleurs chaudes sont calmées, les ombres tirent vers le bleu nuit.
  - La légende dit d'où vient l'image, « photo de l'atelier » ou « visuel généré ». Au téléphone, une ligne sous la liste le dit pour toutes. Une image générée n'entre jamais dans les réalisations.
- **Tôles dessinées.** Une image montre, un dessin explique. Sous l'image du haut, certaines pages ajoutent une tôle calculée avec le même rendu que l'accueil, pour faire comprendre ce qu'une photo ne dit pas. Le texte dit toujours que c'est un dessin.
  - Grêle. La souris ou le doigt repousse les impacts, le bouton les efface tous. Une fois la tôle droite, un lien demande « Et la vôtre ? » et mène au questionnaire. Les impacts reviennent quand la tôle a quitté l'écran, jamais sous les yeux de celui qui lit. L'accueil fait pareil avec sa bosse.
  - Peinture fendue. On déplace la lampe, la ligne se brise toujours au même endroit. Rien ne se redresse, il faut repeindre.
  - Polissage. On fait glisser la limite entre la tôle ternie et la tôle polie. Les lignes sont droites des deux côtés, seul le voile change. La démonstration attend que la tôle soit à l'écran.
  - Rayures. La même rayure à trois profondeurs, vernis, peinture, métal. Trois images fixes, sur les trois lignes de la page, chacune avec ce que sent l'ongle.
  - Débosselage et retour de location n'ont pas de dessin à cet endroit. Une vraie réparation, avant et après, explique mieux.
  - Page introuvable. La bosse remonte sous le doigt puis revient, comme le texte l'annonce.
- **Bandes d'étapes.** Une tôle qui change de gauche à droite au-dessus de trois étapes. Bosse puis lignes droites pour le débosselage, peinture fendue puis apprêt puis teinte neuve pour la carrosserie, roue qui tremble puis qui tourne rond pour les pneus, rayures qui s'effacent pour les pare-chocs, fissure qui s'arrête pour les vitres. Le nettoyage n'en a pas, sa page montre déjà le polissage en grand. Une page ne porte jamais deux fois le même dessin.
- **Nuit.** Une section bleue sur toute la largeur, une seule par page, pour ce qui presse ou ce qui rassure. L'ordre à suivre après la grêle, l'assurance, quand s'arrêter tout de suite, le jour de l'inspection.
- **Boutons.** Un seul bouton plein par vue, les autres sont blancs. Au téléphone, c'est celui de la barre du bas, ceux de la page passent en blanc (`btn--page`). Icône Lucide de 16 px, trait de 1,5.
- **Questionnaires.** Une même carte (`Tool`) et un même bloc de résultat (`Result`). Pour une bosse, un choc ou une rayure, trois questions et un plan de la voiture. Pour un impact, le pare-brise vu du siège. Pour le nettoyage et le retour de location, des cases à cocher. Toujours un premier avis et un message prêt à partir. En anglais, l'avis est en anglais et le message en français, avec une ligne qui demande une réponse en anglais. Au téléphone, un bouton ouvre les SMS. Quand l'avis dit d'appeler, c'est le numéro qui devient le bouton plein, dans le bloc comme dans la barre. À l'ordinateur, un QR code passe le message au téléphone, là où se trouve l'appareil photo. Rien n'est enregistré.
- **Menu.** À l'ordinateur, « Services » ouvre un panneau sous l'en-tête, en trois familles, dont le texte tombe sur les trois lignes de la page. Au téléphone, les neuf services d'abord, en grand et l'un sous l'autre, puis le reste sur deux colonnes. Le menu entre dans un écran de 375 × 667.
- **Réalisations.** Six bosses, texte à gauche et photos à droite, l'une sous l'autre au téléphone. Le cercle se trace quand la bosse arrive à l'écran, une fois. Quand les photos sont l'une sous l'autre, chacune a son moment.
- **Plan.** L'atelier et la station Marcel Sembat, dans le cadre à toutes les largeurs. Porte de Saint-Cloud s'ajoute dès que son nom tient en entier. Un clic sur le plan ouvre l'itinéraire, au clavier le bouton juste à côté fait pareil.
- **Villes voisines.** Une liste sur la page Contact, ville, chemin et distance par la route. Pas de page par ville, Google les tient pour du remplissage et le visiteur aussi.
- **Barre du téléphone.** Appeler et envoyer une photo, toujours sous le pouce. Dans le questionnaire, le second devient « Ouvrir mes SMS » et ouvre le message prêt, il avance au lieu de remonter. Elle s'efface quand les boutons du questionnaire sont à l'écran. Sur les pages des pneus et de l'entretien, où une photo ne sert à rien, elle propose d'appeler et l'itinéraire.
- **Avis.** À l'accueil, la note dans une grande carte, puis trois avis côte à côte, qu'on fait glisser au doigt sur téléphone. Un avis est repris mot pour mot, […] marque une coupe, avec le prénom, l'initiale, le sujet et le mois.
  - Google fixe une partie de la forme. On écrit « sur Google », jamais « note Google », la note est datée, et aucune étoile ne se place à côté du nom de Google. Elles sont donc dans les cartes, pas sous la note. Son logo officiel, pris chez lui, ira sous la date.
  - La loi demande l'ordre des avis, leur date et s'ils sont vérifiés. C'est la petite mention sous le lien.
  - Les cartes ne bougent pas au survol, elles ne mènent nulle part. Seuls la note et le lien ouvrent Google.
  - Sur la page d'un service, une seule phrase, en grand, tirée d'un avis qui parle de ce service.
- **Questions** (`Questions`). Cinq ou six par page de service, dans les mots du client, la plus attendue en premier. Une carte blanche, la première réponse ouverte, on peut en ouvrir plusieurs.
  - La réponse tient dans la première phrase, en noir. Le détail suit, en gris. Un lien, s'il y en a un, passe sur sa propre ligne.
  - Fermée, la flèche est un trait plié. Ouverte, il se redresse. C'est le verbe du site.
  - Un prix ou un délai ne s'écrit que si l'atelier l'a donné. En attendant, on dit de quoi il dépend, ou l'ordre de grandeur du métier.
  - Une règle de droit porte son article, et sa source quand elle surprend.
  - Tout est dans la page dès le départ et marche sans JavaScript.

## Mouvement

- Verbe unique, redresser. Au survol, les lignes de la lampe glissent sur le bouton ou la ligne et s'y posent. Un lien retrace son trait.
- Une animation a une raison, dire ce qui change, montrer d'où ça vient, répondre au geste ou expliquer. Sinon elle n'existe pas. Rien ne bouge au clavier, et rien ne revient tout seul sous les yeux de celui qui lit.
- Trois courbes, dans `tokens.css`. `--ease-out` pour ce qui arrive ou repart, `--ease-in-out` pour ce qui se dessine ou se déplace sur place, `--ease-drawer` pour une grande surface qui traverse l'écran.

| Geste | Durée |
|---|---|
| Appui | 160 ms |
| Survol, à l'aller puis au retour | 250 puis 160 ms |
| Couleur | 150 ms |
| Menu du téléphone et son voile, ouverture puis fermeture | 250 puis 200 ms |
| Liste des services, ouverture puis fermeture | 200 puis 160 ms |
| Étape de l'accueil, celle qui part puis celle qui arrive | 120 puis 250 ms |
| Question, ouverture puis fermeture | 250 puis 200 ms |
| Cercle au marqueur, une fois par bosse | 500 ms |
| Passage d'une page à l'autre | 400 ms |
| Première démonstration du polissage | 1 s |

- Une seule séquence liée au défilement, sur l'accueil. Le défilement reste celui du navigateur, la scène lisse elle-même son avancée. Lenis a été essayé puis retiré, il n'apportait rien.
- À l'arrivée, les lignes sont droites, puis le choc les tord, et l'invitation à appuyer n'apparaît qu'ensuite. C'est la seule entrée de la page, rien d'autre ne bouge en même temps.
- Le cercle se resserre quand on vise la bosse, un peu plus quand on appuie. Il ne disparaît jamais sous la souris.
- D'une page à l'autre, une bande de lumière traverse l'écran, l'ancienne page devant elle, la nouvelle derrière. Les deux ne se superposent jamais. En revenant en arrière, elle repart dans l'autre sens.
- Au repos, le reflet respire. Sans geste du visiteur pendant cinq secondes, tout ce qui bouge seul s'arrête, et repart au premier geste. C'est la règle d'accessibilité sur les mouvements automatiques, et la batterie y gagne.
- Les tôles dessinées reprennent l'image fixe au pixel près avant de bouger. Au repos la lampe se balance d'un dixième d'intervalle, une image sur deux. Une image identique à la précédente n'est pas redessinée. Tout s'arrête hors de l'écran.
- Les pages sans tôle vivante restent immobiles au repos. C'est voulu, on vient y lire.
- En mouvement réduit, plus rien ne se déplace, l'en-tête reste en place et la scène est fixe et complète. Les couleurs et les fondus restent, ils aident à suivre ce qui change.
- Quand plus d'une image sur trois tarde, la définition du reflet baisse pour garder la fluidité (`pace.ts`).

## À éviter

Tour Eiffel, drapeau, halo jaune, titres en majuscules, fond noir, promesses de luxe.
