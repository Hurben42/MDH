/**
 * Crédits des musiques et des effets sonores du jeu, tous pris sur Pixabay (https://pixabay.com/) sous la
 * Pixabay Content License. Affichés par la page « Crédits » (src/components/CreditsPage.jsx).
 *
 * Une entrée par fichier de src/assets/music/ et src/assets/sfx/ :
 *   { file, type: 'musique' | 'effet', title, author, authorUrl, url, usage }
 *  - `author` : le pseudo Pixabay de l'auteur (celui des noms de fichiers téléchargés) ; `authorName` le remplace à
 *    l'affichage quand le site écrit le nom autrement (majuscules) ;
 *  - `authorUrl` : la page de profil Pixabay, quand elle a été vérifiée ; sinon null, et la page renvoie vers la
 *    piste (le profil est lié depuis la page de la piste) ;
 *  - `url` : la page de la piste sur Pixabay ;
 *  - `title` : le titre exact quand il a été lu sur Pixabay (`verified: true`), sinon celui du nom de fichier ;
 *  - `usage` : où on l'entend dans le jeu.
 * Un fichier dont la source est inconnue garderait `author: null` et s'afficherait « à identifier ».
 *
 * Origine : retrouvée d'après les fichiers téléchargés (nom Pixabay « auteur-titre-identifiant.mp3 ») et leur
 * import dans le jeu, confirmée par la durée des fichiers. Ajouter un son : ajouter sa ligne ici.
 */

export const PIXABAY_LICENSE = { name: 'Pixabay Content License', url: 'https://pixabay.com/service/license-summary/' };

const P = 'https://pixabay.com';
const U = (slug) => `${P}/users/${slug}/`;
const M = (slug) => `${P}/music/${slug}/`;
const S = (slug) => `${P}/sound-effects/${slug}/`;

/** Profils vérifiés sur Pixabay, par pseudo. */
const PROFILES = {
  alexzavesa: U('alexzavesa-24262182'),
  ribhavagrawal: U('ribhavagrawal-39286533'),
  sondangsirait419: U('sondangsirait419-44635360'),
  stu9: U('stu9-50616646'),
  sunovia: U('sunovia-48300994'),
  tanweraman: U('tanweraman-29554143'),
  u_xjrmmgxfru: U('u_xjrmmgxfru-47169417'),
  virtualzero: U('virtualzero-34835365'),
  audiopapkin: U('audiopapkin-14728698'),
  black_kumizhi: U('black_kumizhi-40755270'),
  brvhrtz: U('brvhrtz-33128829'),
  'dragon-studio': U('dragon-studio-38165424'),
  phatphrogstudio: U('phatphrogstudio-54178146'),
  magiaz: U('magiaz-10236927'),
  dffdv: U('dffdv-42492812'),
  chisper: U('chisper-12235647'),
  yodguard: U('yodguard-12455005'),
  nineteen95studio: U('nineteen95studio-45052100'),
  tommasomotteran: U('tommasomotteran-55265179'),
  edr: U('edr-1177074'),
  hisound: U('hisound-53693885'),
  rescopicsound: U('rescopicsound-45188866'),
  universfield: U('universfield-28281460'),
  'alex-morgan': U('alex-morgan-54692529'),
  daviddumaisaudio: U('daviddumaisaudio-41768500'),
  fidelfortune: U('fidelfortune-40635205'),
  freesound_community: U('freesound_community-46691455'),
  lazarosv: U('lazarosv-24347528'),
  luis_humanoide: U('luis_humanoide-12661853'),
  nakaradaalexander: U('nakaradaalexander-7260388'),
  rockot: U('rockot-1947599'),
  stageechoesmusic: U('stageechoesmusic-58301571'),
  stereo_color: U('stereo_color-54563004'),
  tunetank: U('tunetank-50201703'),
  vadim_makes_sound: U('vadim_makes_sound-54823268'),
};
/** Noms tels que Pixabay les affiche. */
const NAMES = {
  alexzavesa: 'AleXZavesa', phatphrogstudio: 'PhatPhrogStudio', magiaz: 'MagiaZ', dffdv: 'dffdv', chisper: 'Chisper', yodguard: 'Yodguard', nineteen95studio: 'NINETEEN95STUDIO', tommasomotteran: 'TommasoMotteran', ribhavagrawal: 'RibhavAgrawal', sondangsirait419: 'SondangSirait419', stu9: 'Stu9', sunovia: 'Sunovia', tanweraman: 'TanwerAman', u_xjrmmgxfru: 'u_xjrmmgxfru', virtualzero: 'VirtualZero',
  audiopapkin: 'AudioPapkin', black_kumizhi: 'Black_Kumizhi', brvhrtz: 'BRVHRTZ', 'dragon-studio': 'DRAGON-STUDIO', edr: 'EdR', hisound: 'HiSound', rescopicsound: 'RescopicSound', universfield: 'Universfield',
  'alex-morgan': 'alex-morgan', daviddumaisaudio: 'DavidDumaisAudio', lazarosv: 'lazarosv', luis_humanoide: 'Luis_Humanoide',
  rockot: 'Rockot', stageechoesmusic: 'StageEchoesMusic', stereo_color: 'Stereo_Color', tunetank: 'Tunetank',
  vadim_makes_sound: 'Vadim_Makes_Sound',
};

const music = (file, title, author, slug, usage) => ({ file: `music/${file}.mp3`, type: 'musique', title, author, url: M(slug), usage, verified: true });
const sfx = (file, title, author, slug, usage, verified = false) => ({ file: `sfx/${file}.mp3`, type: 'effet', title, author, url: S(slug), usage, verified });

const RAW = [
  // --- Musiques ---------------------------------------------------------------------------------------------
  music('menu', 'Fantasy Adventure Quest', 'alex-morgan', 'adventure-fantasy-adventure-quest-537478', 'Accueil et choix des factions'),
  music('devian', 'Fantasy Worlds • Frozen North', 'vadim_makes_sound', 'world-fantasy-worlds-frozen-north-569094', 'Arène Dévian : Lac givré'),
  music('drakko', 'Fantasy Worlds • Dwarven Forge', 'vadim_makes_sound', 'world-fantasy-worlds-dwarven-forge-569202', 'Arène Drakko : Terres de lave'),
  music('drakko-2', 'Dragon\'s Anthem II', 'lazarosv', 'video-games-dragonx27s-anthem-ii-453260', 'Arène Drakko : Terres de lave (second morceau)'),
  music('elfe', 'Fantasy Worlds • Elven Forest', 'vadim_makes_sound', 'world-fantasy-worlds-elven-forest-569189', 'Arène Elfe : Clairière des saisons'),
  music('gnome', 'Steampunk Adventure Scherzo (With Sounds)', 'luis_humanoide', 'main-title-steampunk-adventure-scherzo-with-sounds-316269', 'Arène Gnome : Atelier à vapeur'),
  music('hexapoda', 'Japan Asian Cinematic Music', 'tunetank', 'adventure-japan-asian-cinematic-music-349583', 'Arène Hexapoda : Ruche d\'ambre'),
  music('kawap', 'Fantasy Worlds • Desert Kingdom', 'vadim_makes_sound', 'adventure-fantasy-worlds-desert-kingdom-569232', 'Arènes Kawap : Désert aride, Arène du bison'),
  music('nain', 'The Hollow Beneath the Peaks', 'stageechoesmusic', 'celtic-the-hollow-beneath-the-peaks-637339', 'Arène Nain : Mines de mithril'),
  music('nalga', 'Music For Spa', 'rockot', 'meditationspiritual-music-for-spa-184574', 'Arène Nalga : Marécage des profondeurs'),
  music('necro', 'Fantasy Worlds • Bloodmoon Castle', 'vadim_makes_sound', 'adventure-fantasy-worlds-bloodmoon-castle-569495', 'Arènes Nécro : Ossuaire des âmes, Nécropole'),
  music('scribs', 'Tribal Drums Epic Action', 'stereo_color', 'percussion-tribal-drums-epic-action-493732', 'Arène Scribs : Aire des augures'),
  music('zamba', 'Spirit of the WIld', 'nakaradaalexander', 'adventure-spirit-of-the-wild-532703', 'Arène Zamba : Savane du grand acacia'),
  music('kosmo', 'Cyberpunk, synthwave', 'fidelfortune', 'synthwave-cyberpunk-synthwave-351505', 'Arène Kosmo : Verrière des constellations'),
  // Lien à vérifier : la catégorie du morceau dans l'adresse Pixabay n'est pas connue (fichier reçu sans sa page).
  { ...music('qomirs', 'The Mayan Temple', 'big_reggie', 'the-mayan-temple-398720', 'Arène Qomirs : Citadelle du Soleil'), verified: false },

  // --- Effets sonores ---------------------------------------------------------------------------------------
  sfx('achat-orbes', 'Level Complete', 'freesound_gamestudio', 'film-special-effects-level-complete-394515', 'Achat d\'orbes'),
  sfx('amelioration', 'Hologram Menu Appear UI', 'vadim_makes_sound', 'film-special-effects-hologram-menu-appear-ui-546562', 'Bonus reçu, bannière sauvée'),
  sfx('amelioration-eclat', 'Appear Magic', 'freesound_gamestudio', 'film-special-effects-appear-magic-384915', 'Bonus des Elfes, Scribs, Dévian et Kawap ; orbe qui apparaît ; bannière ramassée'),
  sfx('arc', 'Bow Sound', 'u_2c8g87fmmx', 'film-special-effects-bow-sound-596323', 'Tir à l\'arc'),
  sfx('arc-impact', 'A Clean and Precise Game-Style Arrow Impact 4', 'yodguard', 'a-clean-and-precise-game-style-arrow-impact-4-450239', 'Tir des Gnomes et des Drakko'),
  sfx('aura-carillon', 'Mystical Chime', 'u_1cwn0vj1yq', 'film-special-effects-mystical-chime-196405', 'Aura des Dévian'),
  sfx('aura-flute', 'Fantasy Flute Stinger – Magical RPG Forest Victory', 'tommasomotteran', 'musical-fantasy-flute-stinger-magical-rpg-forest-victory-610812', 'Aura des Kawap'),
  sfx('aura-foret', 'Holy Healing Spell 2 – Mystic Forest Magic', 'tommasomotteran', 'film-special-effects-holy-healing-spell-2-mystic-forest-magic-595325', 'Aura des Elfes, Nalga et Hexapoda'),
  sfx('aura-gnome', 'Metal Whoosh Hit 9', 'floraphonic', 'film-special-effects-metal-whoosh-hit-9-201909', 'Aura des Gnomes'),
  sfx('aura-grimoire', 'Fantasy Healing Spell – Soft Magic Chime 2', 'vadim_makes_sound', 'film-special-effects-fantasy-healing-spell-soft-magic-chime-2-546564', 'Aura de Sukel'),
  sfx('aura-sacree', 'Holy Healing Spell', 'tommasomotteran', 'film-special-effects-holy-healing-spell-533279', 'Aura des Nains et des Drakko'),
  sfx('aura-scribs', 'Fantasy Healing Spell – Soft Magic Chime 1', 'vadim_makes_sound', 'film-special-effects-fantasy-healing-spell-soft-magic-chime-1-546563', 'Aura des Scribs'),
  sfx('bond', 'Hero Skill Attack Reveal 1', 'freesound_gamestudio', 'film-special-effects-hero-skill-attack-reveal-1-384975', 'Bonds et sauts'),
  sfx('boule-feu', 'Fire Magic 3', 'yodguard', 'film-special-effects-fire-magic-3-378640', 'Sprit de feu (Alfred)'),
  sfx('chouette', 'Tawny Owl Hooting Sound Effect', 'bible_images', 'nature-tawny-owl-hooting-sound-effect-384538', 'Compétences d\'Oka'),
  sfx('corbeau', 'Raven Solo Call – Horror and Night', 'tanweraman', 'horror-raven-solo-call-horror-and-night-242219', 'Compétences de Blac, Rature'),
  sfx('corbeaux', 'Crow SFX', 'kave_msri', 'nature-crow-sfx-318131', 'Mauvais présage (Frigg, Koav)'),
  sfx('couteau', 'Knife Killing Sound', 'randomahhaccount', 'film-special-effects-knife-killing-sound-332841', 'Attaques de Marama'),
  sfx('defense', 'Shielding Game Sound Effect', 'gargamel10', 'film-special-effects-shielding-game-sound-effect-379733', 'Bonus de défense'),
  sfx('crocodile-grondement', 'Alligator', 'magiaz', 'nature-alligator-411890', 'Sobek : Eaux troubles, Embûche (première moitié)', true),
  sfx('crocodile-rugissement', 'Alligator', 'magiaz', 'nature-alligator-411890', 'Sobek : Roulade de la mort (seconde moitié)', true),
  sfx('bulles', 'Water Bubbling', 'universfield', 'film-special-effects-water-bubbling-278823', 'Onu : Bulle d\'air ; Sobek : Point d\'eau', true),
  sfx('des', '2d6 Rolling Dice', 'freesound_community', 'film-special-effects-072276-2d6-rolling-dice-35975', 'Jet d\'initiative'),
  sfx('eclat-eau', 'Water Splash', 'universfield', 'film-special-effects-water-splash-229315', 'Brenna : Trempe ; Toa : Remous ; Onu : Marteau de corail', true),
  sfx('eclaboussure', 'Water Splash', 'universfield', 'film-special-effects-water-splash-199583', 'Vague, pluie, flaque gluante ; Onu : Ressac, Maelström'),
  sfx('epee', 'Fantasy Sword Unsheath SFX Type 02', 'poorartistt', 'film-special-effects-fantasy-sword-unsheath-sfx-type-02-566458', 'Attaque au corps à corps'),
  sfx('explosion', 'Epic Cinematic Explosion', 'universfield', 'epic-cinematic-explosion-454857', 'Explosions (Baldur, Muryn, Jikh, Mouza), Éclair'),
  sfx('faucon', 'Red-Tailed Hawk Flying Away', 'freesound_community', 'nature-red-tailed-hawk-flying-away-94358', 'Compétences de Kujom'),
  sfx('fin-activation', 'Swoosh 1', 'dragon-studio', 'film-special-effects-swoosh-1-376872', 'Fin d\'activation'),
  sfx('foudre', 'Glitch Sound Effect HD', 'virtual_vibes', 'film-special-effects-glitch-sound-effect-hd-379466', 'Foudre (Gramdah, Bawal)'),
  sfx('fusil', 'Stage Confetti Cannon Blast', 'vadim_makes_sound', 'film-special-effects-stage-confetti-cannon-blast-631977', 'Tir des Nains'),
  sfx('glace', 'Iced Magic 6', 'yodguard', 'film-special-effects-iced-magic-6-378606', 'Attaque magique des Dévian, Poings de glace'),
  sfx('grappin', 'Steel Chain Dragged Hard Reverb', 'freesound_community', 'film-special-effects-steel-chain-dragged-hard-reverb-89392', 'Grappin (Berim), Croc de chaîne (Herni)'),
  sfx('hachoir', 'Zombie SFX', 'dragon-studio', 'horror-zombie-sfx-450450', 'Hachoir (Herni)'),
  sfx('immobilisation', 'Material Stone', 'freesound_gamestudio', 'film-special-effects-material-stone-394497', 'État Immobilisation'),
  sfx('impact-feu', 'Fire Spell Impact', 'dragon-studio', 'film-special-effects-fire-spell-impact-393921', 'Hache embrasée (Frym), souffle, lave'),
  sfx('invisible', 'Magical Reveal Start', 'freesound_gamestudio', 'film-special-effects-magical-reveal-start-388923', 'Héros qui devient invisible'),
  sfx('loup', 'Wolf Howl 1', 'dragon-studio', 'nature-wolf-howl-1-631460', 'Compétences d\'Elowen'),
  sfx('magie-noire', 'Dark Magic 3', 'yodguard', 'film-special-effects-dark-magic-3-378655', 'Malédiction, ombre, colère'),
  sfx('mitrailleuse', 'Machine Gun', 'freesound_community', 'film-special-effects-machine-gun-106285', 'Tir de Brumin'),
  sfx('mort-femme', 'Hurt Sound 2', 'cookiecheese', 'film-special-effects-hurt-sound-2-531759', 'Héroïne hors de combat'),
  sfx('mort-homme', 'Male Hurt Sound', 'freesound_community', 'people-male-hurt-sound-95206', 'Héros hors de combat'),
  sfx('charnier-attaque', 'Zombie SFX', 'dragon-studio', 'horror-zombie-sfx-450450', 'Charnier de Félix : attaque', true),
  sfx('revenant-selection', 'Zombie Sound', 'dragon-studio', 'zombie-sound-357975', 'Revenants de Félix : quand on les choisit', true),
  sfx('revenant-marche', 'Zombie Sound', 'dragon-studio', 'zombie-sound-357975', 'Revenants de Félix : déplacement', true),
  sfx('revenant-attaque', 'Zombie Sound', 'dragon-studio', 'zombie-sound-357975', 'Revenants de Félix : attaque', true),
  sfx('goule-attaque', 'Zombie Voice Growl', 'phatphrogstudio', 'horror-zombie-voice-growl-477834', 'Goule de Félix : attaque', true),
  sfx('grognement-guttural', 'Guttural Snarl', 'dragon-studio', 'guttural-snarl-454250', 'Ernest : Ronge-os', true),
  sfx('goutte', 'Water Drip', 'freesound_community', 'film-special-effects-water-drip-45622', 'Brenna : Rosée ; Nerdaël : Eau de source', true),
  sfx('bourrasque', 'Elemental Spell Impact (Wind)', 'dragon-studio', 'film-special-effects-elemental-spell-impact-wind-478376', 'Nahuk : Bourrasque, Lance des tempêtes, Collet du vent ; Gramdah : Vent violent ; Takouba : Vent de sable (raccourci)', true),
  sfx('fauve-attaque', 'Leopard Attack', 'dffdv', 'nature-leopard-attack-193175', 'Kito : Voltige', true),
  sfx('fauve-feulement', 'Leopard Roar (High Pitched)nxaaxn', 'dffdv', 'nature-leopard-roar-high-pitchednxaaxn-195921', 'Dzata : Sagaie ; Marama : Griffes acérées', true),
  sfx('fauve-rugissement', 'Tiger Attack', 'dffdv', 'nature-tiger-attack-195840', 'Dzata : Bond (extrait)', true),
  sfx('gel', 'Ice Spell Freeze', 'chisper', 'film-special-effects-ice-spell-freeze-645289', 'Stig : Morsure du gel ; Ymir : Muraille de stalagmites, Chute de stalactites ; Ulf : L\'heure du gel ; Snaer : Crocs de givre', true),
  sfx('lumiere', 'Light Magic (1)', 'yodguard', 'film-special-effects-light-magic-1-378661', 'Mitsuki : Soleil levant, Reflet ; Hotaru : Éclair ; Gramdah : Illumination (raccourci)', true),
  sfx('lumiere-douce', 'Light Magic (4)', 'yodguard', 'film-special-effects-light-magic-4-378658', 'Hotaru : Signal, Faux signal ; Sono : Lanterne (raccourci)', true),
  sfx('sceau', 'Sacred Rune Lock – Holy Magic Seal Activation', 'tommasomotteran', 'film-special-effects-sacred-rune-lock-holy-magic-seal-activation-533277', 'Bromm : Sceau de pureté, Sceau de protection, Sceau du châtiment', true),
  sfx('sort-bref', 'Magic Spell', 'freesound_community', 'film-special-effects-magic-spell-6005', 'Grim : Œil d\'Urd ; Drill : Mauvais œil ; Wyrn : Dédoublement', true),
  sfx('sort-sacre', 'Holy Spell Cast', 'dragon-studio', 'musical-holy-spell-cast-450460', 'Bromm : Grand sceau sacré, Marteau consacré ; Gramdah : Purificateur ; Frigg : Purgatoire (raccourci)', true),
  sfx('sort-scintillant', 'Magic Spell', 'universfield', 'film-special-effects-magic-spell-278824', 'Sono : Poussière dorée, Danse de la lune, Pluie d\'écailles ; Kaliana : Planté totémique (raccourci)', true),
  sfx('souffle-feu', 'Elemental Spell Impact (Flame)', 'dragon-studio', 'film-special-effects-elemental-spell-impact-flame-448566', 'Brenna : Souffle de braise ; Trakna : Souffle aveuglant ; Kaliana : Rayon brûlant ; Jikh : Enflammade (raccourci)', true),
  sfx('cri-de-guerre', 'Orc Angry Voice - Combat Shout', 'phatphrogstudio', 'orc-angry-voice-combat-shout-583025', 'Thorak : Cri barbare ; Hönur : Hurlement barbare ; Aata : Hurlements anciens ; Bawal : Chef de meute ; Jikh : Cri intimidant (raccourci)'),
  sfx('grondement-demon', 'Demon Voice - Growling', 'phatphrogstudio', 'horror-demon-voice-growling-503874', 'Slam : Exécution, Tourbillon rouillé', true),
  sfx('necro-touche', 'Lich Demonic Ghost Voice - Taking Damage', 'phatphrogstudio', 'lich-demonic-ghost-voice-taking-damage-582829', 'Nécro : héros touché'),
  sfx('rune', 'Rune Break Magic Spell - Viking RPG SFX', 'tommasomotteran', 'film-special-effects-rune-break-magic-spell-viking-rpg-sfx-598952', 'Grim : Cercle des Nornes, Déjà-vu, Œil de Skuld (raccourci)', true),
  sfx('voix-liche-approche', 'Lich Demonic Voice - Come Closer!', 'phatphrogstudio', 'horror-lich-demonic-voice-come-closer-502312', 'Herni : Ventre spectral', true),
  sfx('voix-liche-pressent', 'Lich Demonic Voice - I Sense You!', 'phatphrogstudio', 'people-lich-demonic-voice-i-sense-you-490452', 'Philipp : Dard spectral ; Alfred : Pluie nécrotique', true),
  sfx('invocation-morts', 'Bones and Flesh Movement', 'freesound_community', 'film-special-effects-bones-and-flesh-movement-98677', 'Félix : Levée des morts, Goule, Charnier', true),
  sfx('necromancie', 'Necromancer Spell 2', 'yodguard', 'horror-necromancer-spell-2-533017', 'Attaque magique des Nécro, Festin d\'âmes (Herni)'),
  sfx('rire-sinistre', 'Demonic Spirit Voice - Sinister Laughter', 'phatphrogstudio', 'horror-demonic-spirit-voice-sinister-laughter-487002', 'Alfred : Marionnette', true),
  sfx('voix-monstre', 'モンスターの声', 'nineteen95studio', 'id-226231', 'Slam : Ruée', true),
  sfx('voix-spectrale', 'Dark Ghost Voice | Horror Vocal Sound', 'tommasomotteran', 'horror-dark-ghost-voice-horror-vocal-sound-561339', 'Philipp : Clouage d\'âme ; Alfred : Téléportation majeure ; Félix : Renvoi', true),
  sfx('neige', 'Snowball Throw and Splatter', 'vadim_makes_sound', 'film-special-effects-snowball-throw-and-splatter-631971', 'Blizzard, Brise glaciale (Hönur)'),
  sfx('ours', 'Bear Growl', 'universfield', 'nature-bear-growl-191995', 'Compétences de Malfuri'),
  sfx('piege-feu', 'Elemental Magic Spell Impact Outgoing', 'rescopicsound', 'film-special-effects-elemental-magic-spell-impact-outgoing-228342', 'Piège de feu'),
  sfx('plongeon', 'Water Splash 02', 'universfield', 'nature-water-splash-02-352021', 'Bombe d\'encre (Kraama), compétences de Merlo'),
  sfx('poison', 'Material Mold', 'freesound_gamestudio', 'film-special-effects-material-mold-394512', 'État Poison'),
  sfx('salve-rotative', 'Gunshot SMG Loop', 'moniker_subriquet', 'film-special-effects-gunshot-smg-loop-203469', 'Salve rotative (Brumin)'),
  sfx('seisme', 'Earth Magic 5', 'yodguard', 'film-special-effects-earth-magic-5-378598', 'Séismes et chocs au sol'),
  sfx('soin', 'Magic Sparkle Shimmer', 'vadim_makes_sound', 'film-special-effects-magic-sparkle-shimmer-631984', 'Soins'),
  sfx('sort', 'Spell Casting', 'universfield', 'film-special-effects-spell-casting-229208', 'Attaque magique'),
  sfx('sort-arcane', 'Magical Spell Cast', 'daviddumaisaudio', 'film-special-effects-magical-spell-cast-190272', 'Attaque magique des Kawap', true),
  sfx('sort-impact', 'Epic Spell Impact', 'dragon-studio', 'film-special-effects-epic-spell-impact-478364', 'Compétences qui frappent'),
  sfx('sprit', 'Impact Plasma Sci-Fi Energy Hit', 'vadim_makes_sound', 'film-special-effects-impact-plasma-sci-fi-energy-hit-601137', 'Sprits'),
  sfx('teleport', 'Dark Magic 6', 'yodguard', 'film-special-effects-dark-magic-6-378652', 'Téléportation'),
  sfx('terre', 'Earth Magic 3', 'yodguard', 'film-special-effects-earth-magic-3-378600', 'Fosse, dune, ensevelissement'),
  sfx('touche', 'Male Hurt 7', 'freesound_community', 'people-male-hurt7-48124', 'Héros touché'),
  sfx('touche-jeune', 'Young Man Being Hurt', 'freesound_community', 'people-young-man-being-hurt-95628', 'Héros touché (Elfes, Scribs, Kawap, Nalga)'),
  sfx('tranche', 'Knife Slice', 'freesound_community', 'film-special-effects-knife-slice-41231', 'Taillades'),
  sfx('xp', 'SFX Magic', 'freesound_community', 'film-special-effects-080245-sfx-magic-84935', 'Gain d\'expérience'),
  // --- Effets des Kosmo (sons futuristes) -------------------------------------------------------------------
  sfx('etoile-algol', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Algol pose son étoile (hauteur modifiée, la plus grave)', true),
  sfx('etoile-altair', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Altaïr pose son étoile (hauteur modifiée, la plus aiguë)', true),
  sfx('etoile-deneb', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Deneb pose son étoile (hauteur modifiée)', true),
  sfx('etoile-mira', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Mira pose son étoile (hauteur modifiée)', true),
  sfx('etoile-rigel', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Rigel pose son étoile (hauteur modifiée)', true),
  sfx('etoile-sirius', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Sirius pose son étoile (hauteur modifiée)', true),
  sfx('etoile-vega', 'Sci-Fi HUD Notification Ping', 'vadim_makes_sound', 'film-special-effects-sci-fi-hud-notification-ping-547867', 'Kosmo : Vega pose son étoile (hauteur d\'origine)', true),
  sfx('kosmo-aura', 'Power Up 01A', 'edr', 'film-special-effects-power-up-01a-484722', 'Aura des Kosmo', true),
  sfx('kosmo-eclipse', 'Power Outage', 'hisound', 'power-outage-451574', 'Kosmo : Éclipse d\'Algol', true),
  sfx('kosmo-gravite', 'Sub drop short', 'brvhrtz', 'film-special-effects-sub-drop-short-232033', 'Kosmo : Attraction, Effondrement, Implosion (raccourci)', true),
  sfx('kosmo-impact', 'Cyberpunk Bass Impact Effect', 'black_kumizhi', 'film-special-effects-cyberpunk-bass-impact-effect-479138', 'Kosmo : Répulsion, Impact, Pluie d\'étoiles ; pluie de météorites', true),
  sfx('kosmo-mecanisme', 'Sound Design Elements-Robot mechanism-060', 'audiopapkin', 'film-special-effects-sound-design-elements-robot-mechanism-060-570944', 'Kosmo : Compas de Vega', true),
  sfx('kosmo-mort', 'Power Off', 'dragon-studio', 'film-special-effects-power-off-386180', 'Kosmo : héros K.O.', true),
  sfx('kosmo-sort', 'Sci-Fi Weapon - Shoot - Firing - Plasma PP 01', 'rescopicsound', 'film-special-effects-sci-fi-weapon-shoot-firing-plasma-pp-01-233828', 'Kosmo : attaque de magie', true),
  sfx('kosmo-tir', 'Sci-Fi Weapon - Shoot - Firing - Pulse DN 05', 'rescopicsound', 'film-special-effects-sci-fi-weapon-shoot-firing-pulse-dn-05-233832', 'Kosmo : tir d\'Altaïr', true),
  sfx('kosmo-tir-court', 'Sci-Fi Weapon - Shoot - Firing - Plasma KU 05', 'rescopicsound', 'film-special-effects-sci-fi-weapon-shoot-firing-plasma-ku-05-233818', 'Kosmo : tir de Deneb', true),
  sfx('kosmo-touche', 'Low Power Warning', 'universfield', 'technology-low-power-warning-487889', 'Kosmo : héros touché (raccourci)', true),
  // --- Zamba, Tavaké, Toa, brûlure (14 décembre) ------------------------------------------------------------
  sfx('aura-zamba', 'Rise Ding Whoosh 5', 'alexzavesa', 'film-special-effects-rise-ding-whoosh-5-462996', 'Aura des Zamba (raccourci)', true),
  sfx('baleine', 'whale sound - type 4', 'ribhavagrawal', 'nature-whale-sound-type-4-235993', 'Toa : Chant de la conque', true),
  sfx('brulure', 'Burn Flesh 01', 'u_xjrmmgxfru', 'film-special-effects-burn-flesh-01-266302', 'Brûlure subie', true),
  sfx('corail-pousse', 'Flesh Growing (Horror)', 'tanweraman', 'horror-flesh-growing-horror-392360', 'Toa : Barrière de corail (raccourci)', true),
  sfx('coup-double', 'Punch 03', 'universfield', 'film-special-effects-punch-03-352040', 'Kifaru : Gauche-droite ; Tavaké : Coup de melon', true),
  sfx('coup-lourd', 'Punch Impact Hit', 'universfield', 'film-special-effects-punch-impact-hit-567196', 'Bogo : Coup de tête ; Bok : Ruade', true),
  sfx('coup-poing', 'Punch 04', 'universfield', 'film-special-effects-punch-04-383965', 'Corps à corps de Kifaru', true),
  sfx('herbes', 'Hit Plant 03', 'u_xjrmmgxfru', 'film-special-effects-hit-plant-03-266292', 'Dzata : Hautes herbes', true),
  sfx('onde', 'Radio Wave', 'freesound_community', 'film-special-effects-radio-wave-101552', 'Tavaké : Onde mentale', true),
  sfx('sonar', 'Submarine Sonar', 'dragon-studio', 'film-special-effects-submarine-sonar-386154', 'Tavaké : Sonar', true),
  sfx('sonar-ping', 'Sonar ping', 'sunovia', 'film-special-effects-sonar-ping-289721', 'Tavaké : Suggestion', true),
  sfx('souffle-lance', 'Rise Ding Whoosh 3', 'alexzavesa', 'film-special-effects-rise-ding-whoosh-3-462995', 'Kito : Moulinet, Lance tournoyante, Cyclone (raccourci)', true),
  sfx('transe', 'Rise Ding Whoosh 7', 'alexzavesa', 'film-special-effects-rise-ding-whoosh-7-463001', 'Drill : Transe (raccourci)', true),
  sfx('zamba-mort', 'Bear Roar Cinematic Growling HD', 'virtualzero', 'nature-bear-roar-cinematic-growling-hd-375396', 'Zamba : héros K.O. (extrait)', true),
  sfx('zamba-mugissement', 'Dinosaur 2', 'freesound_community', 'film-special-effects-dinosaur-2-86565', 'Bogo : Défi, Troupeau', true),
  sfx('zamba-rhino', 'Badak', 'sondangsirait419', 'nature-badak-220048', 'Kifaru : Coup de corne, Charge (raccourci)', true),
  sfx('zamba-rugissement', 'Roar 1', 'stu9', 'nature-roar-1-352871', 'Dzata : Mise à mort', true),
  sfx('zamba-touche', 'Bear Roar Cinematic Growling HD', 'virtualzero', 'nature-bear-roar-cinematic-growling-hd-375396', 'Zamba : héros touché (extrait)', true),
];

export const CREDITS = RAW.map((c) => ({
  ...c,
  authorName: c.author ? NAMES[c.author] ?? c.author : null,
  authorUrl: c.author ? PROFILES[c.author] ?? null : null,
  license: PIXABAY_LICENSE.name,
}));

/** Les crédits groupés par auteur (ordre alphabétique), musiques d'abord dans chaque groupe ; « à identifier » à la fin. */
export function creditsByAuthor(list = CREDITS) {
  const groups = new Map();
  for (const c of list) {
    const key = c.author ?? '';
    if (!groups.has(key)) groups.set(key, { author: c.author, name: c.authorName, url: c.authorUrl, tracks: [] });
    groups.get(key).tracks.push(c);
  }
  const order = { musique: 0, effet: 1 };
  return [...groups.values()]
    .map((g) => ({ ...g, tracks: g.tracks.sort((a, b) => order[a.type] - order[b.type] || a.title.localeCompare(b.title)) }))
    .sort((a, b) => (!a.author) - (!b.author) || a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
}
