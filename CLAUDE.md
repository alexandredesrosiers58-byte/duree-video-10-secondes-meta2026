# Aide-mémoire de session

Répondre en français québécois. Client : Pizzeria Péppé & Co, 115, boul. Taché Ouest, Montmagny, peppeetco.com.

## Remise en route d'une nouvelle session
1. Installer les skills `Melvynx/video-agent-skills` dans `~/.claude/skills/` (cloner puis copier), puis lancer le `setup.mjs` du moteur `short-editing`.
2. Compiler whisper.cpp (`whisper-cli` dans `/usr/local/bin`) et télécharger `ggml-large-v3-turbo-q5_0.bin` dans `/root/.cache/whisper-cpp/`. Exporter `NODE_USE_ENV_PROXY=1` pour Node.
3. Le moteur cherche le style dans `<racine>/styles/peppe/` : travailler depuis la racine de ce dépôt (un lien `/home/user/video-agent` vers le dépôt garde les anciens chemins des gabarits valides).
4. Les vidéos brutes arrivent par lien Google Drive public (`gdown`) ou par le chat (compressées en 720p/1080p).

## Flux d'une vidéo
1. Planche-contact + transcription. Minutage : retranscrire chaque phrase séparément (`whisper-cli -ml 1 -sow`) et vérifier les pauses sur l'enveloppe RMS. Un sous-titre n'arrive jamais avant le mot.
2. Préparer la prise : couper début/fin, ajouter 2,2 s d'image figée pour la carte de fin (`tpad`), encoder les segments 4K séparément.
3. `short.mjs init edits/short-<nom> --source takes/<prise>.mp4 --style peppe`, copier `spec.js` et `overlay.html` du dernier projet, adapter `IN/OUT/END`, `CAPS`, `WIN`, les zooms et les sons.
4. `capture` de l'overlay (alpha) → `prepare` → `stills` (relire) → `all`. Après toute modification de l'overlay : refaire `capture` ET `prepare` avant `all`, sinon l'ancien habillage reste dans le rendu.
5. Export : 1080×1920, 30 i/s, H.264 20 Mbit/s, AAC 256 kbit/s, fondu de sortie. Vérifier une image du fichier final.
6. Durée minimale : plus de 10 secondes (exigence de monétisation Meta).

## Règles du style (voir `styles/peppe/style.json`, section notes)
- `grade: false`; `tighten` à 9 partout (ne jamais retirer les silences automatiquement).
- Bandeau vert « Jour N », transition éclair + whoosh après l'annonce, clic sur l'image de promo, 4 sons au maximum.
- Cadrer serré quand la personne est filmée de loin; zooms rares, au début d'une phrase.
- Bip : sinus 1 kHz à environ -15 dB sur le mot, sous-titre avec astérisques.
- Caption sur demande : court, avec 5 mots-clics.
- Effets en réserve : `styles/peppe/EFFETS-A-ESSAYER.md` (seulement sur demande).
