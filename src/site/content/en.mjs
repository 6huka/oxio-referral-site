/*
|--------------------------------------------------------------------------
| English content
|--------------------------------------------------------------------------
|
| Strings may contain simple HTML (<strong>, <a>). Keep fr.mjs in step:
| both files must have the same keys and the same number of FAQ items.
|
| `year` and `monthYear` are placeholders that the Worker replaces with the
| live date, so never type a year by hand here.
|
| Facts about oxio come from its own pages (see `sources`). Re-check them
| now and then, and update factsCheckedIso in config.mjs when you do.
|
*/

export default ({ code, year, monthYear }) => {
  const c = `<strong>${code}</strong>`;

  const sources = {
    referral: { label: "oxio: Referral program", href: "https://oxio.ca/en/referral" },
    worth: {
      label: "oxio help center: What happens when I apply a promo or referral code at checkout?",
      href: "https://aide.oxio.ca/en/article/10bjz2t/"
    },
    howto: {
      label: "oxio help center: How do I use a referral or promo code when signing up?",
      href: "https://aide.oxio.ca/en/article/how-can-i-add-a-referral-code-when-signing-up-12vtdh3/"
    },
    rules: { label: "oxio: Ground rules (fees, equipment, guarantee)", href: "https://oxio.ca/en/ground-rules" },
    internet: { label: "oxio: Home internet plans", href: "https://oxio.ca/en/internet" },
    equipment: {
      label: "oxio help center: What modems and routers does oxio use?",
      href: "https://aide.oxio.ca/en/article/what-modems-and-routers-does-oxio-use-1sahvt1/"
    },
    speed: {
      label: "oxio help center: What internet speed do I need?",
      href: "https://aide.oxio.ca/en/article/what-internet-speed-do-i-need-s8omiz/"
    },
    cancel: {
      label: "oxio help center: How do I cancel my oxio internet services?",
      href: "https://aide.oxio.ca/en/article/how-do-i-cancel-my-oxio-internet-services-x287f/"
    },
    suspend: {
      label: "oxio help center: Can I suspend my oxio service?",
      href: "https://aide.oxio.ca/en/article/can-i-suspend-my-oxio-service-1hw50rh/"
    },
    card: {
      label: "oxio help center: Do I need a credit card to sign up for oxio?",
      href: "https://aide.oxio.ca/en/article/do-i-need-a-credit-card-to-sign-up-for-oxio-y58eso/"
    }
  };

  return {
    locale: "en-CA",
    hreflang: "en",
    ogLocale: "en_CA",
    name: "English",
    short: "EN",

    ui: {
      skip: "Skip to content",
      navLabel: "Main navigation",
      nav: {
        home: "Oxio code",
        howto: "How to use",
        program: "Referral program",
        fees: "Plans & fees",
        faq: "FAQ"
      },
      footerNav: {
        home: "Oxio promo code",
        howto: "How to use the code",
        program: "Oxio referral program",
        fees: "Oxio plans and fees",
        faq: "Referral code FAQ"
      },
      langLabel: "Language",
      themeLabel: "Dark mode",
      updated: `Updated ${monthYear}`,
      breadcrumbLabel: "Breadcrumb",
      breadcrumbHome: "Home",
      factsChecked: (date) => `Facts checked against oxio’s own pages in ${date}.`,
      sourcesTitle: "Sources",

      couponLabel: "Oxio referral code",
      couponStatus: "Active",
      copy: "Copy",
      copyAria: `Copy referral code ${code}`,
      cta: "Get 1 month free",
      couponNote: "Opens oxio’s order page through my referral link, and copies the code for you too.",
      copyCode: "Copy code",
      perks: ["1 month free", "Any plan"],
      howLink: "How it works",

      band: {
        title: "Your first month of internet, free.",
        text: `Use referral code ${c} through the link, or enter it at checkout.`
      },

      sticky: {
        aria: "Quick actions",
        label: "Oxio code",
        copy: "Copy",
        cta: "Get offer"
      },

      demo: {
        caption: "Where the code goes: the order summary is at the top of the screen on mobile and on the right on desktop. Simplified drawing, not oxio’s actual checkout.",
        summary: "Order summary",
        plan: "Internet plan",
        field: "Referral/promo code",
        apply: "Apply",
        success: "Free month applied"
      },

      footer: {
        pages: "Pages",
        language: "Language",
        disclaimer:
          "Independent customer website. This site is not owned, operated, sponsored or endorsed by oxio.",
        disclosure:
          "This site shares my personal oxio referral code. I may receive a referral credit if you use it and the referral qualifies under oxio’s program."
      },

      ogAlt: `Oxio referral code ${code}: get your first month of internet free`,

      notFound: {
        title: "Page not found",
        text: "That page doesn’t exist. The Oxio referral code is one click away.",
        cta: "Back to the Oxio referral code"
      }
    },

    pages: {
      home: {
        title: `Oxio Promo Code ${monthYear}: 1 Month Free (${code})`,
        description: `Oxio promo code ${code}: your first month of internet free, on any plan. Code shown upfront, no reveal clicks. Updated ${monthYear}.`,
        h1: `Oxio promo code <em>${year}</em>`,
        lead: `${c} is an Oxio referral code that works like a promo code: use the link or enter it at checkout and get your <strong>first month of internet free</strong>, on any plan.`,
        trust: [
          "Code shown upfront, no “reveal code” clicks",
          "1 free month on any plan, per oxio’s rules",
          "Personal code from a real oxio customer"
        ],

        facts: [
          { value: "1 month", label: "of internet free for you" },
          { value: "Any plan", label: "the free month works on every oxio plan" },
          { value: "2 ways", label: "referral link, or code at checkout" },
          { value: "1 code", label: "per order: codes can’t be combined" }
        ],

        steps: {
          eyebrow: "How it works",
          title: "How do I use the Oxio referral code?",
          items: [
            {
              title: "Tap the link or copy the code",
              text: `The referral link includes ${c}. Prefer to type it? Copy the code.`
            },
            {
              title: "Enter your address and pick a plan",
              text: "Check availability at your address and choose any oxio plan."
            },
            {
              title: "Apply the code in the order summary",
              text: `At checkout, find the referral/promo code box, enter ${c} and click Apply. Check that the free month shows before you pay.`
            }
          ],
          cta: "See the step-by-step guide"
        },

        thanks: {
          eyebrow: "Thank you",
          title: "Thanks for using my referral.",
          paragraphs: [
            "This code has already helped multiple new oxio customers receive their first month free.",
            `I appreciate everyone who signs up through my referral link or uses code ${c}.`
          ],
          signature: "Your referrer, a fellow oxio customer"
        },

        infoHead: {
          eyebrow: "Good to know",
          title: "Promo code, referral code, and what you actually get"
        },

        info: [
          {
            title: "Oxio promo code or referral code?",
            text: `Lots of people search for an “Oxio promo code”. The code on this page is an oxio referral code. It goes in the same referral/promo code box at checkout and, under oxio’s current program, gives you your first month free.`
          },
          {
            title: "What do you get with the Oxio referral code?",
            text: "One free month of oxio internet, on any plan. Oxio says all official promo and referral codes are worth exactly 1 free month."
          },
          {
            title: "How does the Oxio referral program work?",
            text: "Every oxio customer has a personal referral code. You get your first month free, and the person who referred you gets a free month once you’ve been an active customer for 2 consecutive months.",
            link: { page: "program", label: "Read the full referral program guide" }
          },
          {
            title: "Can you get free internet with Oxio?",
            text: "Your first month can be free with a referral code. That’s one free month, not permanently free internet: regular plan charges apply afterward.",
            link: { page: "fees", label: "See oxio’s fees and what’s included" }
          }
        ],

        faq: {
          eyebrow: "FAQ",
          title: "Oxio referral code FAQ",
          cta: "View all questions"
        },

        disclosure: {
          title: "Referral disclosure",
          text: "I may receive a free-month referral credit after the referral meets oxio’s eligibility requirements. Using the code costs you nothing."
        },

        sources: [sources.referral, sources.worth, sources.howto]
      },

      howto: {
        title: `How to Use Oxio Referral Code ${code} (${year} Guide)`,
        description: `Two ways to use Oxio referral code ${code}: sign up with the referral link, or enter the code in the order summary at checkout and click Apply. Step by step.`,
        crumb: "How to use",
        h1: `How to Use Oxio Referral Code ${code}`,
        lead: "There are two ways to apply the referral. Both use the same code and give you the same free month.",

        options: [
          {
            badge: "Easiest",
            title: "Use the referral link",
            text: `The referral link carries code ${c}.`,
            steps: [
              "Tap the referral button below.",
              "Enter your address and choose an available plan.",
              "Continue to checkout.",
              "Check that the code shows in the order summary before you pay."
            ],
            action: "Sign up with referral link"
          },
          {
            title: "Enter the code manually",
            text: `Copy ${c} and apply it yourself at checkout.`,
            steps: [
              `Copy referral code ${c}.`,
              "Start your oxio order: enter your address and choose a plan.",
              "At checkout, find the referral/promo code box in the order summary.",
              `Enter ${c} and click Apply.`,
              "Check that the free month shows before you pay."
            ],
            action: `Copy code ${code}`
          }
        ],

        where: {
          title: "Where is the referral/promo code box?",
          text: "It’s in the order summary at checkout: at the top of the screen on a phone, and on the right-hand side on a computer."
        },

        troubleshoot: {
          title: "Code not applying?",
          items: [
            `Type it exactly: ${c}, in capital letters with no spaces.`,
            "Try the referral link: the code is part of it. Then check that the code shows in the order summary.",
            `Only one code works per order. Entering ${c} replaces any other code already applied.`,
            "Still stuck? Contact oxio support before completing your order."
          ]
        },

        receive: {
          title: "What do you receive?",
          text: "Your first month of oxio internet free, on any plan. Oxio says codes are worth exactly 1 free month."
        },

        more: {
          title: "Need more information?",
          text: (faqHref, programHref) =>
            `See the <a href="${faqHref}">Oxio referral code FAQ</a> or <a href="${programHref}">how the referral program works</a>.`
        },

        sources: [sources.howto, sources.worth]
      },

      program: {
        title: `Oxio Referral Program ${year}: How It Works & What You Get`,
        description: `How the oxio referral program works: you get 1 free month on any plan, and your referrer gets one after 2 months. Rules, limits and finding your code.`,
        crumb: "Referral program",
        h1: "How the Oxio Referral Program Works",
        lead: "Every oxio customer gets a personal referral code. Here’s what each side gets, when it arrives, and the rules oxio sets.",

        sides: [
          {
            badge: "You, the new customer",
            title: "1 free month",
            points: [
              "Your first month of oxio internet is free.",
              "Works on any oxio plan.",
              "Use a referral link, or enter a code at checkout."
            ]
          },
          {
            badge: "The person who referred you",
            title: "1 free month credit",
            points: [
              "Credited once you’ve been an active oxio customer for 2 consecutive months.",
              "Customers can refer as many people as they want."
            ]
          }
        ],

        rules: {
          title: "Rules worth knowing",
          items: [
            "<strong>1-month maximum.</strong> Oxio says all official promo and referral codes are worth exactly 1 free month. It doesn’t offer codes for more.",
            "<strong>One code per checkout.</strong> Codes can’t be stacked or combined. Entering a new code replaces the one already applied.",
            "<strong>Applied at checkout.</strong> The code goes in the referral/promo code box in the order summary, then you click Apply."
          ]
        },

        findCode: {
          title: "How do I find my own oxio referral code?",
          text: "Once you’re an oxio customer, log in to your client portal and open the Referral tab. Your personal referral code is there, ready to share."
        },

        cta: {
          title: "Ready to get your free month?",
          text: `Use referral code ${c} through the link, or enter it at checkout.`
        },

        sources: [sources.referral, sources.worth, sources.howto]
      },

      fees: {
        title: `Oxio Plans & Fees ${year}: Equipment, Contract, Costs`,
        description: "What oxio charges besides your monthly plan: a free modem loan, no term contract, free speed changes, unlimited downloads, a 60-day guarantee and how cancelling works.",
        crumb: "Plans & fees",
        h1: "Oxio plans and fees: what you’ll pay",
        lead: "Oxio.ca doesn’t list monthly prices: you see the plans and prices when you start an order. Everything else, from fees to equipment and cancelling, is set out in oxio’s own rules and help center. Here it is in one place.",

        glance: {
          eyebrow: "At a glance",
          title: "Costs besides your monthly plan",
          cols: ["Item", "What oxio says"],
          rows: [
            ["Card check at signup", "$1 if your first month is free, refunded right away"],
            ["Modem", "Lent to you free of charge"],
            ["Wi-Fi router", "Provided by oxio. You can also use your own."],
            ["Extra Wi-Fi pods", "Rental fees apply"],
            ["Changing your speed", "$0, any time"],
            ["Term contract", "None. To leave, you cancel with oxio (2–30 business days’ notice online)"],
            ["Data", "Unlimited downloads on all plans (oxio notes terms apply)"],
            ["Your first month", `Free with referral code ${c}`]
          ],
          note: "Oxio.ca doesn’t list monthly prices; you see them when you start an order.",
          extra: `Oxio’s <a href="${sources.rules.href}" target="_blank" rel="noopener">ground rules</a> also list a few fees that only apply in specific situations, such as a returned payment ($12, plus taxes). For fees charged by its partners, oxio says it will remind you before charging them.`
        },

        speed: {
          eyebrow: "Choosing a plan",
          title: "Which speed do you need?",
          text: "Oxio’s help center gives these general estimates of the download speed you need, based on how many devices are connected at home. You can change speed later at no charge, though a previous plan or price may no longer be available.",
          cols: ["Download speed", "Devices", "Good for"],
          rows: [
            ["15–30 Mbps", "3–4", "One person streaming and checking email"],
            ["50–75 Mbps", "5–9", "HD video on a device or two"],
            ["100–200 Mbps", "10–13", "Video calls, 4K streaming, online gaming"],
            ["300–500 Mbps", "14–19", "Smart homes, competitive gaming"],
            ["750–1,000 Mbps", "20–25", "8K video, large downloads"]
          ]
        },

        equipment: {
          title: "Equipment and setup",
          items: [
            "<strong>Modem:</strong> oxio lends it to you free of charge, and the service only works with a modem oxio provides.",
            "<strong>Router:</strong> oxio provides a Wi-Fi router, and you’re free to use your own instead.",
            "<strong>Coaxial cable:</strong> not included. Oxio recommends an RG6 cable, 6 ft or shorter, to prevent signal loss.",
            "<strong>Delivery:</strong> equipment ships by Purolator, typically in 3–5 business days."
          ]
        },

        leaving: {
          title: "Contract, guarantee and cancelling",
          items: [
            "<strong>No term contract.</strong> You can cancel whenever you like. Unplugging or returning the equipment doesn’t cancel the service: you need to cancel with oxio.",
            "<strong>60-day satisfaction guarantee.</strong> If you’re not satisfied in your first 60 days, oxio checks whether you’re eligible for a refund of what you’ve paid. Equipment must be returned. Conditions apply.",
            "<strong>Cancelling:</strong> online, you pick a cancellation date 2–30 business days ahead. Oxio covers return shipping, and equipment must reach its warehouse within 21 days or it’s charged.",
            "<strong>Unused days:</strong> refunded once all equipment is received, within 15–30 business days.",
            "<strong>Seasonal suspension:</strong> pause service for up to 6 months and keep your equipment. A fee applies, depending on the network in your area."
          ]
        },

        hikes: {
          title: "Does oxio raise prices?",
          text: `Oxio advertises its home internet plans with “no price hikes”. Its help center adds that prices for new customers sometimes change, and that cancelling means giving up your fixed price. Check the current wording on <a href="${sources.internet.href}" target="_blank" rel="noopener">oxio’s internet page</a> before you order.`
        },

        sources: [sources.rules, sources.card, sources.equipment, sources.speed, sources.cancel, sources.suspend, sources.internet]
      },

      faq: {
        title: `Oxio Referral Code FAQ (${year}) | ${code}`,
        description: `Answers about Oxio referral code ${code}: what it’s worth, where to enter it, whether codes can be combined and what to do if it doesn’t apply.`,
        crumb: "FAQ",
        h1: "Oxio Referral Code FAQ",
        lead: `Common questions about referral code ${c} and oxio’s free-month offer.`,
        cta: "See how to apply it"
      }
    },

    faq: [
      {
        q: "What is the Oxio referral code?",
        a: `The Oxio referral code featured on this site is ${c}. You can use it through the referral link or enter it yourself at checkout.`
      },
      {
        q: "How much is an Oxio promo code worth?",
        a: "One free month of internet, on any plan. Oxio says all official promo and referral codes are worth exactly 1 free month, and it doesn’t offer codes for more."
      },
      {
        q: "Where do I enter the Oxio referral code?",
        a: `At checkout, after entering your address. Find the referral/promo code box in the order summary (at the top of the screen on mobile, on the right on desktop), enter ${c} and click Apply. If you use the referral link, check that the code shows in the order summary before you pay.`
      },
      {
        q: `Is there an Oxio promo code for ${year}?`,
        a: `Yes. Referral code ${c} works in ${year}. It goes in the same referral/promo code box at checkout and gives you your first month free.`
      },
      {
        q: "Can I combine the code with another promo code?",
        a: "No. Oxio allows one code per checkout, and codes can’t be stacked. Entering a new code replaces any code already applied."
      },
      {
        q: "Can existing Oxio customers use the code?",
        a: "Oxio’s help center describes entering a code when you sign up, at checkout. If you already have an oxio account, ask oxio support."
      },
      {
        q: "The code isn’t working. What should I do?",
        a: `Make sure it’s entered exactly as ${c} (capital letters, no spaces), or try the referral link. If it still won’t apply, contact oxio support before completing your order.`
      },
      {
        q: "Is this an official Oxio website?",
        a: "No. This is an independent customer website sharing my personal oxio referral code. It isn’t owned, operated, sponsored or endorsed by oxio."
      },
      {
        q: "Do you benefit if I use the code?",
        a: "Yes. Under oxio’s program, I get a free-month credit after you’ve been an active oxio customer for 2 consecutive months. It costs you nothing, and you still get your own free month."
      }
    ],

    homeFaq: [1, 2, 4]
  };
};
