export const en = {
  meta: {
    title: "SATR — Check before you trust",
    description:
      "Understand suspicious messages, links, and job offers in plain language, with the reasons shown. No account needed to start.",
  },
  a11y: {
    skipToContent: "Skip to main content",
    languageLabel: "Language",
    switchTo: "Switch to Arabic",
  },
  brand: {
    name: "SATR",
    tagline: "Check before you trust.",
  },
  home: {
    heroTitle: "Spot the trick before it spots you.",
    heroBody:
      "SATR helps you understand suspicious messages, links, and job offers, and shows you exactly why they look risky. We never open links for you, and you don't need an account to start.",
    cardsTitle: "What do you want to check?",
    comingSoon: "Coming soon",
    cards: {
      message: {
        title: "Check a message",
        body: "Paste a suspicious text or chat message to see its warning signs.",
      },
      link: {
        title: "Check a link",
        body: "Inspect a web address and its domain without opening it.",
      },
      job: {
        title: "Check a job or opportunity",
        body: "Review a job post, internship, or scholarship before you share details or pay anything.",
      },
      sos: {
        title: "Think you've been scammed?",
        body: "Clear, prioritized steps and official channels for what to do next.",
      },
    },
    principlesTitle: "How SATR works",
    principles: [
      {
        title: "We show our reasons",
        body: "Every result lists the signs we found, how sure we are about each one, and why it matters.",
      },
      {
        title: "We never promise “safe”",
        body: "If we find no warning signs, that is not a guarantee. We tell you exactly what we checked.",
      },
      {
        title: "Your privacy comes first",
        body: "Checks work without an account. We don't keep what you paste unless you choose to save it.",
      },
      {
        title: "We never open links",
        body: "We don't visit, preview, or make clickable the links you check.",
      },
    ],
  },
  footer: {
    line: "SATR is an awareness tool. It does not replace official channels from your bank, employer, or government.",
    privacy: "Privacy",
    terms: "Terms",
  },
  legal: {
    draftNotice:
      "Draft — pending legal review. This text is a placeholder and is not a final legal document.",
    privacy: {
      title: "Privacy policy",
      sections: [
        {
          title: "What we process",
          body: "Text, links, and job details you submit for analysis are processed to produce your result. By default we do not store them.",
        },
        {
          title: "What we keep",
          body: "We keep anonymous, aggregate counts with no content and no link to you. A random anonymous cookie supports rate limiting.",
        },
        {
          title: "Your choices",
          body: "You can use SATR without an account. You can clear your browser data at any time. Account and report features will be described here before they launch.",
        },
      ],
    },
    terms: {
      title: "Terms of use",
      sections: [
        {
          title: "What SATR is",
          body: "SATR gives educational risk indicators based on the information you provide. It is not a guarantee, and it is not legal, financial, or security advice.",
        },
        {
          title: "Your responsibility",
          body: "Verify important decisions through official channels before you act. Do not rely on SATR alone for money, identity, or account decisions.",
        },
        {
          title: "Acceptable use",
          body: "Do not use SATR to harass people, to attack systems, or to submit content you have no right to share.",
        },
      ],
    },
  },
  notFound: {
    title: "This page doesn't exist",
    body: "The link may be out of date, or the address may have a typo.",
    back: "Back to home",
  },
};

export type EnDictionary = typeof en;
