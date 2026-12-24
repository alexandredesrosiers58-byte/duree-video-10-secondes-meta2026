# Style : peppe

Copié de trois reels, mesurés le 27 novembre 2026 :

- https://www.instagram.com/p/DdzTuekmppl/ (peppeetco, dégustation de poutine, 35,6 s)
- https://www.instagram.com/p/DeU8Xzpkdlh/ (peppeetco, party de Noël, 25,8 s)
- https://www.instagram.com/p/DgIVgdRisTW/ (pitapitneufchatel, bols, 16,2 s) : même recette de montage, autre palette

Couleurs et logo repris des normes graphiques Péppé & Co. Appliqué par-dessus le style.md de short-editing : ce qui n'est pas ici reste comme là-bas.

## Coupes
- Coupes franches partout, aucun fondu. Un seul effet de transition par vidéo au plus : un flash de lumière blanche d'environ 0,2 s entre deux lieux ou deux personnes (Noël à 4,2 s, Pita Pit à 1,7 s).
- Rythme : un plan toutes les 2,5 s environ sur les reels Péppé (compté à l'œil sur les planches : environ 14 plans en 35,6 s et 10 en 25,8 s ; la détection automatique n'en voit que 6 et 2 parce que ce sont des sauts sur le même sujet). Pita Pit coupe plus vite : 10 coupes détectées en 16,2 s, soit un plan toutes les 1,5 s.

## Cadrage
- Caméra plein écran du début à la fin. Jamais d'écran partagé.
- Tête entre 10 % (plan large, taille aux genoux) et 25 % (plan serré, poitrine) de la hauteur de l'image.
- Les changements de taille tombent tous sur une coupe : on alterne large et serré. Aucun zoom à l'intérieur d'un plan, aucune poussée lente.

## Sous-titres
- Petits, blancs, en minuscules, italique gras sans empattement (type Poppins), ombre douce, sans bloc.
- 1 à 3 mots à la fois, posés sur la poitrine, vers 50 % de la hauteur. Jamais sur la bouche ni sur le plat.
- Chaque groupe apparaît d'un coup quand il est dit.

## Mots-clés et cartes
- 3 à 5 mots-clés par vidéo en gros, à la place du sous-titre : capitales italiques rouges avec contour blanc, sur 1 ou 2 lignes (« FROMAGE FRAIS », « SQUITCH SQUITCH », « NOS FOURS À PIZZA »), lettres qui arrivent une à une, puis une petite ligne en script blanc dessous (« de la fromagerie », « la bouchée parfaite »).
- Note chiffrée : gros chiffres rouges qui s'écrivent un à un (« 9 », « 9. », « 9.2 »).
- Cartes rouges à coins arrondis et bordure blanche, texte blanc, environ 55 % de la largeur, sur la poitrine : adresse, logo du fournisseur. Elles restent 1,5 à 2,5 s.
- Bandeau rouge pleine largeur pour un courriel (Noël, 17 à 20 s).

## Hook (0 à 2,5 s)
- Carte titre sur verre dépoli au centre : une petite ligne blanche, le mot-clé énorme en rouge, un bandeau rouge dessous (« NOUVELLE / POUTINE / ATTENDS SA NOTE 👀 »).
- Deux photos détourées du produit dans les coins haut-gauche et bas-droit (poutine, pizza, sapin).
- La carte sort en lettres qui s'éparpillent vers 2,5 s.

## Fin
- Logo Péppé & Co sur la poitrine, puis carte adresse, puis site web en rouge. Environ 5 s au total, avant une dernière blague ou un plan à deux.

## Son
- La voix porte tout : niveau global mesuré à -14,1 à -14,4 LUFS sur les trois reels.
- Musique très basse, presque inaudible sur les reels Péppé : fond à -43 dB (poutine) et -36,5 dB (Noël) contre une voix à -13,5 dB, soit 23 à 30 dB sous la voix. Plus présente chez Pita Pit (-32 dB, 19 dB sous la voix). Mesure approximative : niveau des 10 % de fenêtres de 20 ms les plus calmes, sans isolation de la voix.
- Des traits fins et aigus sur le spectrogramme pendant le hook et les entrées de texte : de petits clics d'interface. Non copiés (voir « Laissé de côté »).
- Tempo de la musique non mesuré : trop basse pour compter les temps.

## Étalonnage
- Image claire, naturelle, saturée, sans vignette. `grade: true` (étalonnage par défaut du moteur, ajusté sur le visage).

## Laissé de côté
- Les clics sur chaque entrée de texte : bruit de mouvement, toujours rejeté une fois copié.
- Le vert fluo et le blanc de Pita Pit : remplacés par Rouge Marinara #E03C39, Vert Romarin #02463A et Rose Prosciutto #F4CDC6.
- Le halo violet de Pita Pit (7,5 s) : hors charte.
- La police script des reels : aucune police script dans les normes graphiques. À garder seulement si elle est fournie.

## Comment short-editing l'applique
- `layout.keys: [[0, 0]]` : caméra plein écran pour toute la vidéo.
- Sous-titres : `band` avec `bg: 'none'`, Poppins 600, 46 px, 3 mots max. L'italique n'est pas une clé du moteur : à vérifier sur les premières images.
- Mots-clés, cartes rouges, carte titre du hook, note chiffrée et bandeau courriel : à poser à la main dans chaque `spec.js` (boards `text` / composant HTML), sur le mot qui les nomme.
- Photos détourées du hook : vraies photos du resto, à fournir en PNG détouré dans `assets/`.
- Logo : version monochrome rose ou blanche sur la vidéo. Les normes interdisent la version deux couleurs sur une photo.
- Polices de marque : déposer Roster Condensed Bold et Mundial Narrow dans `assets/fonts/` et régler `font.src` ; en attendant, Archivo Black et Poppins.
- Vitesse 1,0 (débit naturel des reels), coupes `hard`, aucun kit d'effets sonores.

## Pas encore fait
- Le test sur une prise et la comparaison image par image avec l'original (étapes 4 et 5) : aucune prise dans `video-agent/takes/` et moteur de rendu non installé dans cette session.
