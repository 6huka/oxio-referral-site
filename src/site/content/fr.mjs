/*
|--------------------------------------------------------------------------
| Contenu français (français canadien)
|--------------------------------------------------------------------------
|
| Same keys as en.mjs. Write normal spaces before “:”, “%”, “$” and inside
| « »; frenchSpacing() turns them into non-breaking spaces so they never
| wrap onto a new line. Terms follow oxio’s own French pages:
| « programme de référencement », « code de référence », « Appliquer »,
| « Sommaire de la commande », « code promo ou de parrainage ».
|
*/

const NBSP = "\u00a0";

function frenchSpacing(value) {
  if (typeof value === "string") {
    return value
      .replace(/ ([:»%$])/g, `${NBSP}$1`)
      .replace(/« /g, `«${NBSP}`);
  }

  if (typeof value === "function") {
    return (...args) => frenchSpacing(value(...args));
  }

  if (Array.isArray(value)) {
    return value.map(frenchSpacing);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, frenchSpacing(item)])
    );
  }

  return value;
}

export default ({ code, year, monthYear }) => {
  const c = `<strong>${code}</strong>`;

  const sources = {
    referral: { label: "oxio : Référencement", href: "https://oxio.ca/fr/referencement" },
    worth: {
      label: "Centre d’aide oxio : Que se passe-t-il lorsque j’applique un code promo ou de référence au moment de payer?",
      href: "https://aide.oxio.ca/fr/article/1s1mv5y/"
    },
    howto: {
      label: "Centre d’aide oxio : Utiliser un code de référencement ou un code promo à l’inscription",
      href: "https://aide.oxio.ca/fr/article/10a9htx/"
    }
  };

  return frenchSpacing({
    locale: "fr-CA",
    hreflang: "fr",
    ogLocale: "fr_CA",
    name: "Français",
    short: "FR",

    ui: {
      skip: "Aller au contenu",
      navLabel: "Navigation principale",
      nav: {
        home: "Code Oxio",
        howto: "Mode d’emploi",
        program: "Programme",
        faq: "FAQ"
      },
      footerNav: {
        home: "Code promo Oxio",
        howto: "Comment utiliser le code",
        program: "Programme de référencement Oxio",
        faq: "FAQ du code de référence"
      },
      langLabel: "Langue",
      themeLabel: "Mode sombre",
      updated: `Mis à jour en ${monthYear}`,
      breadcrumbLabel: "Fil d’Ariane",
      breadcrumbHome: "Accueil",
      factsChecked: (date) => `Faits vérifiés sur les pages d’oxio en ${date}.`,
      sourcesTitle: "Sources",

      couponLabel: "Code de référence Oxio",
      couponStatus: "Actif",
      copy: "Copier",
      copyAria: `Copier le code de référence ${code}`,
      cta: "Obtenir 1 mois gratuit",
      couponNote: "Ouvre la page de commande d’oxio avec le code inclus, et le copie pour vous au passage.",
      copyCode: "Copier le code",
      perks: ["1 mois gratuit", "Tout forfait"],
      howLink: "Comment ça marche",

      band: {
        title: "Votre premier mois d’internet, gratuit.",
        text: `Utilisez le code de référence ${c} avec le lien, ou entrez-le au paiement.`
      },

      sticky: {
        aria: "Actions rapides",
        label: "Code Oxio",
        copy: "Copier",
        cta: "Profiter"
      },

      demo: {
        caption: "Où entrer le code : le sommaire de la commande est en haut de l’écran sur mobile et à droite sur ordinateur. Dessin simplifié, pas le vrai paiement d’oxio.",
        summary: "Sommaire de la commande",
        plan: "Forfait internet",
        field: "Code promo ou de parrainage",
        apply: "Appliquer",
        success: "Mois gratuit appliqué"
      },

      footer: {
        pages: "Pages",
        language: "Langue",
        disclaimer:
          "Site indépendant d’un client. Ce site n’est ni détenu, ni exploité, ni commandité, ni approuvé par oxio.",
        disclosure:
          "Ce site partage mon code de référence oxio personnel. Je peux recevoir un crédit de référence si vous l’utilisez et que la référence est admissible au programme d’oxio."
      },

      ogAlt: `Code de référence Oxio ${code} : obtenez votre premier mois d’internet gratuit`,

      notFound: {
        title: "Page introuvable",
        text: "Cette page n’existe pas. Le code de référence Oxio est à un clic.",
        cta: "Retour au code de référence Oxio"
      }
    },

    pages: {
      home: {
        title: `Code promo Oxio ${monthYear} : 1 mois gratuit (${code})`,
        description: `Code promo Oxio ${code} : premier mois d’internet gratuit, peu importe le forfait. Code affiché d’emblée, sans clic. Mis à jour en ${monthYear}.`,
        h1: `Code promo Oxio <em>${year}</em>`,
        lead: `${c} est un code de référence Oxio qui fonctionne comme un code promo : utilisez le lien ou entrez-le au paiement et obtenez votre <strong>premier mois d’internet gratuit</strong>, peu importe le forfait.`,
        trust: [
          "Code affiché d’emblée, sans clic pour le révéler",
          "1 mois gratuit sur tout forfait, selon les règles d’oxio",
          "Code personnel d’un vrai client oxio"
        ],

        facts: [
          { value: "1 mois", label: "d’internet gratuit pour vous" },
          { value: "Tout forfait", label: "le mois gratuit s’applique à tous les forfaits oxio" },
          { value: "2 façons", label: "lien de référence, ou code au paiement" },
          { value: "1 code", label: "par commande : pas de cumul possible" }
        ],

        steps: {
          eyebrow: "Comment ça marche",
          title: "Comment utiliser le code de référence Oxio?",
          items: [
            {
              title: "Utilisez le lien ou copiez le code",
              text: `Le lien de référence inclut ${c}. Vous préférez l’entrer vous-même? Copiez le code.`
            },
            {
              title: "Entrez votre adresse et choisissez un forfait",
              text: "Vérifiez la disponibilité à votre adresse et choisissez n’importe quel forfait oxio."
            },
            {
              title: "Appliquez le code dans le sommaire",
              text: `Au paiement, trouvez la case du code promo ou de parrainage, entrez ${c} et cliquez sur Appliquer. Vérifiez que le mois gratuit s’affiche avant de payer.`
            }
          ],
          cta: "Voir le guide étape par étape"
        },

        thanks: {
          eyebrow: "Merci",
          title: "Merci d’utiliser ma référence.",
          paragraphs: [
            "Ce code a déjà aidé plusieurs nouveaux clients oxio à obtenir leur premier mois gratuit.",
            `Merci à tous ceux qui s’inscrivent avec mon lien de référence ou qui utilisent le code ${c}.`
          ],
          signature: "Votre référent, client oxio comme vous"
        },

        infoHead: {
          eyebrow: "Bon à savoir",
          title: "Code promo, code de parrainage et ce que vous obtenez vraiment"
        },

        info: [
          {
            title: "Code promo, code de parrainage ou code de référence Oxio?",
            text: `Beaucoup de gens cherchent un « code promo Oxio » ou un « code de parrainage Oxio ». Le code sur cette page est un code de référence oxio. Il s’entre dans la même case « code promo ou de parrainage » au paiement et, selon le programme actuel d’oxio, vous donne votre premier mois gratuit.`
          },
          {
            title: "Qu’obtenez-vous avec le code de référence Oxio?",
            text: "Un mois d’internet oxio gratuit, peu importe le forfait. Selon oxio, tous les codes promo et de référence officiels valent exactement 1 mois gratuit."
          },
          {
            title: "Comment fonctionne le programme de référencement Oxio?",
            text: "Chaque client oxio a un code de référence personnel. Vous obtenez votre premier mois gratuit, et la personne qui vous a référé reçoit un mois gratuit une fois que vous êtes client actif depuis 2 mois consécutifs.",
            link: { page: "program", label: "Lire le guide complet du programme" }
          },
          {
            title: "Peut-on avoir internet gratuitement avec Oxio?",
            text: "Votre premier mois peut être gratuit avec un code de référence. C’est un mois gratuit, et non internet gratuit en permanence : les frais habituels du forfait s’appliquent ensuite."
          }
        ],

        faq: {
          eyebrow: "FAQ",
          title: "FAQ du code de référence Oxio",
          cta: "Voir toutes les questions"
        },

        disclosure: {
          title: "Divulgation",
          text: "Je peux recevoir un crédit d’un mois gratuit une fois que la référence répond aux critères d’admissibilité d’oxio. Utiliser le code ne vous coûte rien."
        },

        sources: [sources.referral, sources.worth, sources.howto]
      },

      howto: {
        title: `Code de référence Oxio ${code} : comment l’utiliser (${year})`,
        description: `Deux façons d’utiliser le code de référence Oxio ${code} : le lien de référence, ou le code dans le sommaire de la commande, puis Appliquer.`,
        crumb: "Mode d’emploi",
        h1: `Comment utiliser le code de référence Oxio ${code}`,
        lead: "Il y a deux façons d’appliquer la référence. Les deux utilisent le même code et donnent le même mois gratuit.",

        options: [
          {
            badge: "Le plus simple",
            title: "Utiliser le lien de référence",
            text: "Le code de référence est déjà inclus dans le lien.",
            steps: [
              "Cliquez sur le bouton de référence ci-dessous.",
              "Entrez votre adresse et choisissez un forfait disponible.",
              "Passez à la caisse.",
              "Vérifiez que le code apparaît dans le sommaire de la commande avant de payer."
            ],
            action: "S’inscrire avec le lien de référence"
          },
          {
            title: "Entrer le code manuellement",
            text: `Copiez ${c} et appliquez-le vous-même au paiement.`,
            steps: [
              `Copiez le code de référence ${c}.`,
              "Commencez votre commande oxio : entrez votre adresse et choisissez un forfait.",
              "Au paiement, trouvez la case du code promo ou de parrainage dans le sommaire de la commande.",
              `Entrez ${c} et cliquez sur Appliquer.`,
              "Vérifiez que le mois gratuit s’affiche avant de payer."
            ],
            action: `Copier le code ${code}`
          }
        ],

        where: {
          title: "Où se trouve la case du code?",
          text: "Dans le sommaire de la commande, au paiement : en haut de l’écran sur un téléphone, et à droite sur un ordinateur."
        },

        troubleshoot: {
          title: "Le code ne s’applique pas?",
          items: [
            `Entrez-le exactement : ${c}, en majuscules et sans espaces.`,
            "Utilisez plutôt le lien de référence, qui inclut le code automatiquement.",
            `Un seul code fonctionne par commande. Entrer ${c} remplace tout autre code déjà appliqué.`,
            "Toujours bloqué? Contactez le soutien d’oxio avant de terminer votre commande."
          ]
        },

        receive: {
          title: "Qu’est-ce que vous obtenez?",
          text: "Votre premier mois d’internet oxio gratuit, peu importe le forfait. Selon oxio, les codes valent exactement 1 mois gratuit."
        },

        more: {
          title: "Besoin de plus d’information?",
          text: (faqHref, programHref) =>
            `Consultez la <a href="${faqHref}">FAQ du code de référence Oxio</a> ou <a href="${programHref}">le fonctionnement du programme de référencement</a>.`
        },

        sources: [sources.howto, sources.worth]
      },

      program: {
        title: `Programme de référencement Oxio ${year} : comment ça marche`,
        description: `Programme de référencement oxio : 1 mois gratuit pour vous, peu importe le forfait, et 1 mois pour votre référent après 2 mois. Règles et limites.`,
        crumb: "Programme de référencement",
        h1: "Comment fonctionne le programme de référencement Oxio",
        lead: "Chaque client oxio a un code de référencement personnel. Voici ce que chacun obtient, à quel moment, et les règles fixées par oxio.",

        sides: [
          {
            badge: "Vous, le nouveau client",
            title: "1 mois gratuit",
            points: [
              "Votre premier mois d’internet oxio est gratuit.",
              "Valable sur n’importe quel forfait oxio.",
              "Utilisez un lien de référence ou entrez un code au paiement."
            ]
          },
          {
            badge: "La personne qui vous a référé",
            title: "1 mois gratuit en crédit",
            points: [
              "Crédité une fois que vous êtes client actif d’oxio depuis 2 mois consécutifs.",
              "Aucune limite au nombre de personnes qu’un client peut référer."
            ]
          }
        ],

        rules: {
          title: "Les règles à connaître",
          items: [
            "<strong>Maximum de 1 mois.</strong> Selon oxio, tous les codes promo et de référence officiels donnent exactement 1 mois gratuit. Oxio n’offre pas de codes donnant plusieurs mois.",
            "<strong>Un seul code par commande.</strong> Les codes ne peuvent pas être cumulés. Entrer un nouveau code remplace celui déjà appliqué.",
            "<strong>Appliqué au paiement.</strong> Le code s’entre dans la case du code promo ou de parrainage, dans le sommaire de la commande, puis on clique sur Appliquer."
          ]
        },

        findCode: {
          title: "Comment trouver mon propre code de référencement Oxio?",
          text: "Une fois client, connectez-vous à votre espace client oxio. Votre code personnel se trouve dans l’onglet « Référencement », prêt à partager."
        },

        cta: {
          title: "Prêt à obtenir votre mois gratuit?",
          text: `Utilisez le code de référence ${c} avec le lien, ou entrez-le au paiement.`
        },

        sources: [sources.referral, sources.worth, sources.howto]
      },

      faq: {
        title: `FAQ code de référence Oxio (${year}) | ${code}`,
        description: `Réponses sur le code de référence Oxio ${code} : sa valeur, où l’entrer, si les codes se cumulent et quoi faire s’il ne s’applique pas.`,
        crumb: "FAQ",
        h1: "FAQ du code de référence Oxio",
        lead: `Questions fréquentes sur le code de référence ${c} et l’offre d’un mois gratuit d’oxio.`,
        cta: "Voir comment l’appliquer"
      }
    },

    faq: [
      {
        q: "Quel est le code de référence Oxio?",
        a: `Le code de référence Oxio présenté sur ce site est ${c}. Vous pouvez l’utiliser avec le lien de référence ou l’entrer vous-même au paiement.`
      },
      {
        q: "Combien vaut un code promo Oxio?",
        a: "Un mois d’internet gratuit, peu importe le forfait. Selon oxio, tous les codes promo et de référence officiels valent exactement 1 mois gratuit, et oxio n’offre pas de codes pour davantage."
      },
      {
        q: "Où entrer le code de référence Oxio?",
        a: `Au paiement, après avoir entré votre adresse. Trouvez la case du code promo ou de parrainage dans le sommaire de la commande (en haut de l’écran sur mobile, à droite sur ordinateur), entrez ${c} et cliquez sur Appliquer. Avec le lien de référence, le code est déjà inclus.`
      },
      {
        q: `Y a-t-il un code promo Oxio en ${year}?`,
        a: `Oui. Le code de référence ${c} fonctionne en ${year}. Il s’entre dans la même case « code promo ou de parrainage » au paiement et vous donne votre premier mois gratuit.`
      },
      {
        q: "Peut-on cumuler le code avec un autre code promo?",
        a: "Non. Oxio permet un seul code par commande, et les codes ne peuvent pas être cumulés. Entrer un nouveau code remplace tout code déjà appliqué."
      },
      {
        q: "Les clients actuels d’Oxio peuvent-ils utiliser le code?",
        a: "Les codes s’appliquent au paiement lors d’une commande; ils visent donc les nouvelles inscriptions. Si vous avez déjà un compte oxio, renseignez-vous auprès du soutien d’oxio."
      },
      {
        q: "Le code ne fonctionne pas. Que faire?",
        a: `Assurez-vous de l’entrer exactement ainsi : ${c} (en majuscules, sans espaces), ou utilisez le lien de référence, qui inclut le code automatiquement. Si le code ne s’applique toujours pas, contactez le soutien d’oxio avant de terminer votre commande.`
      },
      {
        q: "Est-ce un site officiel d’Oxio?",
        a: "Non. Il s’agit du site indépendant d’un client qui partage son code de référence oxio personnel. Il n’est ni détenu, ni exploité, ni commandité, ni approuvé par oxio."
      },
      {
        q: "Recevez-vous quelque chose si j’utilise le code?",
        a: "Oui. Selon le programme d’oxio, je reçois un crédit d’un mois gratuit une fois que vous êtes client actif d’oxio depuis 2 mois consécutifs. Cela ne vous coûte rien, et vous obtenez quand même votre propre mois gratuit."
      }
    ],

    homeFaq: [1, 2, 4]
  });
};
