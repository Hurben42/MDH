/**
 * Pages légales du jeu : mentions légales, confidentialité (RGPD), conditions d'utilisation, cookies.
 *
 * Ce sont des MODÈLES. Les passages entre doubles accolades — {{comme ceci}} — sont à compléter par l'éditeur du
 * jeu (identité, adresse, contact, hébergeur…) ; ils s'affichent surlignés « à compléter » tant qu'ils restent là.
 * Rien de personnel n'est écrit ici d'office.
 *
 * Chaque page : { id, title, intro?, sections: [{ title, paragraphs: [texte], list?: [texte] }] }.
 * Dans le texte, **gras** est mis en valeur.
 */

/** Date de la dernière mise à jour des textes, affichée en tête de chaque page. */
export const LEGAL_UPDATED = '{{date de mise à jour}}';

/** Nom du jeu, tel qu'il apparaît dans les textes. */
const GAME = 'Medieval Heroes Arena';

export const LEGAL_PAGES = [
  {
    id: 'mentions',
    title: 'Mentions légales',
    intro: `Informations prévues par la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).`,
    sections: [
      {
        title: 'Éditeur du jeu',
        paragraphs: [`${GAME} est édité par :`],
        list: [
          'Nom ou raison sociale : {{nom de l\'éditeur ou de la société}}',
          'Statut : {{particulier, micro-entreprise, société (forme, capital)}}',
          'Adresse : {{adresse postale}}',
          'SIRET / RCS : {{numéro, le cas échéant}}',
          'Contact : {{adresse e-mail de contact}}',
          'Directeur de la publication : {{nom du responsable de la publication}}',
        ],
      },
      {
        title: 'Hébergement',
        paragraphs: ['Le jeu est hébergé par :'],
        list: [
          'Hébergeur du site : {{nom de l\'hébergeur}} — {{adresse}} — {{téléphone ou site}}',
          'Hébergeur des comptes joueurs : {{nom du service de comptes, ex. Supabase Inc.}} — {{adresse}} — région des serveurs : {{région}}',
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          `L'ensemble des éléments du jeu (règles, textes, illustrations, personnages, plateaux, icônes, musiques, sons et code) est la propriété de l'éditeur ou fait l'objet d'une autorisation d'utilisation. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite.`,
        ],
      },
      {
        title: 'Signaler un contenu',
        paragraphs: [
          'Pour signaler un contenu illicite (un pseudo par exemple) ou une erreur, écrivez à {{adresse e-mail de contact}}.',
        ],
      },
    ],
  },
  {
    id: 'confidentialite',
    title: 'Confidentialité',
    intro: `Comment ${GAME} traite vos données personnelles, conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.`,
    sections: [
      {
        title: 'Responsable du traitement',
        paragraphs: ['{{nom de l\'éditeur}}, {{adresse postale}}, joignable à {{adresse e-mail de contact}}.'],
      },
      {
        title: 'Sans compte : rien ne quitte votre appareil',
        paragraphs: [
          'Vous pouvez jouer sans compte. Dans ce cas, le jeu ne garde vos informations que **dans votre navigateur** (stockage local) ; elles ne sont envoyées à aucun serveur :',
        ],
        list: [
          'votre profil de joueur : pseudo, avatar, nombre de parties et de victoires ;',
          'vos réglages : son, musique, niveau de l\'IA ;',
          'votre progression dans le didacticiel.',
        ],
      },
      {
        title: 'Avec un compte',
        paragraphs: [
          'Si vous créez un compte, nous traitons :',
        ],
        list: [
          'votre adresse e-mail (ou l\'identifiant fourni par Google si vous vous connectez avec Google) ;',
          'votre pseudo et votre avatar ;',
          'vos statistiques de jeu (parties, victoires, niveau), enregistrées en fin de partie.',
        ],
      },
      {
        title: 'Pourquoi et sur quelle base',
        paragraphs: [
          'Ces données servent uniquement à faire fonctionner votre compte : vous connecter, retrouver votre progression sur un autre appareil, afficher votre pseudo. La base légale est l\'**exécution du service** que vous demandez en créant un compte (article 6.1.b du RGPD).',
          'Aucune donnée n\'est vendue, louée ni utilisée à des fins publicitaires. Le jeu ne contient **ni publicité ni outil de mesure d\'audience**.',
        ],
      },
      {
        title: 'Destinataires et hébergement',
        paragraphs: [
          'Les données des comptes sont hébergées par {{nom du service de comptes, ex. Supabase Inc.}}, qui agit comme sous-traitant, sur des serveurs situés {{région / pays}}. {{Si hors Union européenne : préciser la garantie de transfert, ex. clauses contractuelles types.}}',
          'Si vous choisissez la connexion avec Google, Google reçoit votre demande de connexion selon sa propre politique de confidentialité.',
        ],
      },
      {
        title: 'Durée de conservation',
        paragraphs: [
          'Vos données sont gardées tant que votre compte existe. Un compte inactif depuis {{durée, ex. 3 ans}} est supprimé, après un e-mail de prévenance. Quand vous supprimez votre compte, vos données sont effacées sous {{délai, ex. 30 jours}}.',
        ],
      },
      {
        title: 'Vos droits',
        paragraphs: [
          'Vous pouvez à tout moment accéder à vos données, les corriger, les effacer, en obtenir une copie (portabilité), vous opposer à leur traitement ou en demander la limitation. La plupart de ces actions se font directement depuis votre compte (modifier le pseudo, supprimer le compte) ; pour le reste, écrivez à {{adresse e-mail de contact}}.',
          'Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (www.cnil.fr).',
        ],
      },
      {
        title: 'Mineurs',
        paragraphs: [
          'En France, un mineur de moins de 15 ans ne peut créer de compte qu\'avec l\'accord d\'un titulaire de l\'autorité parentale. Le jeu reste jouable sans compte.',
        ],
      },
    ],
  },
  {
    id: 'conditions',
    title: 'Conditions d\'utilisation',
    intro: `Ces conditions encadrent l'utilisation de ${GAME}. En jouant, vous les acceptez.`,
    sections: [
      {
        title: 'Le service',
        paragraphs: [
          `${GAME} est un jeu de stratégie au tour par tour, jouable gratuitement dans un navigateur, seul contre l'IA ou à deux sur le même écran. Le jeu est en **version bêta** : il peut évoluer, connaître des interruptions ou des erreurs, et votre progression peut exceptionnellement être réinitialisée.`,
        ],
      },
      {
        title: 'Compte',
        paragraphs: [
          'Le compte est facultatif. Vous êtes responsable de la confidentialité de vos moyens de connexion. Un seul compte par personne.',
        ],
      },
      {
        title: 'Pseudo et comportement',
        paragraphs: [
          'Votre pseudo est visible des autres joueurs. Il ne doit pas être injurieux, discriminatoire, à caractère sexuel, usurper l\'identité d\'une personne ou porter atteinte aux droits d\'un tiers. Il est interdit de tricher, d\'exploiter volontairement un bug ou de perturber le service.',
          'En cas de manquement, l\'éditeur peut modifier le pseudo, suspendre ou supprimer le compte.',
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          'Le jeu et tous ses contenus restent la propriété de l\'éditeur. Vous disposez d\'un droit d\'utilisation personnel et non commercial. Les captures d\'écran et vidéos de vos parties sont permises, à condition de ne pas les présenter comme un contenu officiel.',
        ],
      },
      {
        title: 'Responsabilité',
        paragraphs: [
          'Le jeu est fourni tel quel. L\'éditeur fait de son mieux pour qu\'il fonctionne, sans pouvoir garantir l\'absence d\'interruption ou d\'erreur, ni la conservation de la progression gardée dans le navigateur (qui disparaît si vous effacez les données du site).',
        ],
      },
      {
        title: 'Fin d\'utilisation',
        paragraphs: [
          'Vous pouvez supprimer votre compte à tout moment depuis la page Compte. L\'éditeur peut arrêter le jeu en prévenant les joueurs à l\'avance lorsque c\'est possible.',
        ],
      },
      {
        title: 'Modifications et droit applicable',
        paragraphs: [
          'Ces conditions peuvent évoluer ; la date de mise à jour figure en tête de page. Elles sont soumises au droit français. En cas de litige, une solution amiable sera recherchée avant toute action ; à défaut, les tribunaux français sont compétents.',
          'Contact : {{adresse e-mail de contact}}.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    intro: 'Le jeu n\'utilise aucun cookie publicitaire ni de mesure d\'audience. C\'est pourquoi il ne vous demande pas votre consentement.',
    sections: [
      {
        title: 'Ce que le jeu garde dans votre navigateur',
        paragraphs: [
          'Le jeu utilise uniquement le **stockage local** du navigateur, pour des informations strictement nécessaires à son fonctionnement (exemptées de consentement, article 82 de la loi Informatique et Libertés) :',
        ],
        list: [
          'mdh-profil — votre profil de joueur (pseudo, avatar, parties, victoires) ;',
          'mdh-music — vos réglages de son et de musique ;',
          'mdh-ai-level — le niveau de l\'IA choisi ;',
          'mdh-didacticiel — les leçons du didacticiel terminées ;',
          'session de connexion — seulement si vous avez un compte, pour rester connecté.',
        ],
      },
      {
        title: 'Fichiers du jeu en cache',
        paragraphs: [
          'Pour charger plus vite et consommer moins de données, le jeu garde ses images et ses sons dans le cache du navigateur (service worker). Ce cache ne contient aucune donnée personnelle.',
        ],
      },
      {
        title: 'Tout effacer',
        paragraphs: [
          'Vous pouvez supprimer ces informations à tout moment depuis les réglages de votre navigateur (« Effacer les données du site »). Sans compte, votre profil local sera alors perdu.',
        ],
      },
    ],
  },
];
