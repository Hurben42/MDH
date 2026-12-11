Musiques du jeu : une par arène (`necro.mp3`…) et `menu.mp3` pour l'écran de choix des factions.
Noms, variantes (`necro-2.mp3`) et prompts de génération : docs/prompts-musique.md.

Format : MP3 à **112 kbit/s** (un morceau de 3 min 30 ≈ 3 Mo), chargé seulement quand il joue. Un nouveau morceau
s'allège avec : `ffmpeg -i in.mp3 -map_metadata -1 -codec:a libmp3lame -b:a 112k out.mp3`
