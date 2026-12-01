import type { ProjectNarrative } from '../project-narratives';

export const narrative: ProjectNarrative = {
  summary:
    "I built shpenjit.org, the animated Next.js website that gives NJIT's SHPE chapter one front door for events, the Gala, convention, sponsors, and team.",
  sections: [
    {
      title: 'The Challenge',
      paragraphs: [
        "When I became Webmaster, the chapter's web presence was scattered and stale. There was a site the e-board could not touch without a developer, plus one-off microsites spun up for each event, so every new event risked another page with its own look and its own owner. The chapter needed (1) one site that covered everything it does, from events and the annual Gala to convention, sponsorships, programs, and team, and (2) a site that would stay current after I graduated.",
        'I started the repository on November 7, 2025, so the website came before the mobile app and ran alongside it. Most of the commits in the repository are mine, and I carried the design and the build.',
      ],
    },
    {
      title: 'The Design',
      paragraphs: [
        'I chose Next.js with the App Router and TypeScript, styled with Tailwind, because the site is mostly content that should load fast, and the App Router lets pages render on the server by default. The repo has no database. The project began with a Prisma setup, but Prisma is not in the dependencies today: the team roster, resources, and Gala content live in typed data files, which keeps the whole thing deployable as a plain Next.js project.',
        'The lesson I took from the fragmented old setup was that a shared design system is what keeps a multi-purpose org site from splitting into a dozen mismatched microsites. So the Gala, Convention, InternSHPE, and SHPEtinas each became routes inside one codebase, sharing the same navigation, tokens, and components, instead of separate sites.',
        'For motion I used Framer Motion and GSAP, and for the atmospheric backdrops (an aurora, a galaxy, a dark veil) I used OGL, a small WebGL library, rather than a heavier 3D engine. The trade-off was bundle weight against effect, and the backdrops are the only place I reached for WebGL.',
      ],
    },
    {
      title: 'The Gala Experience',
      paragraphs: [
        'The Gala page was the most ambitious piece. It is a scrolling story with a hero, three pillars, a gallery, event details, an FAQ, a chaptered story, and a closing call to action, served at /gala behind its own dark shell. Its content lives in one file as the single source of truth, section order is a registry rather than hard-coded markup, and every section sits inside an error boundary so one broken block cannot take down the page. The navigation controls respect reduced-motion preferences, and the fullscreen menu uses dialog semantics.',
        "The page first used the Lenis smooth-scroll library, and I replaced it with native scrolling plus Framer Motion parallax. I also built a tiered sponsor page for the Gala with Platinum, Gold, and Community treatments and QR codes on the sponsor detail pages. After the event I changed the page's copy to a post-event recap.",
      ],
    },
    {
      title: 'The Contact Form and Security',
      paragraphs: [
        "The contact form sends mail through Resend and is the site's only server endpoint. It started with validation only. In August I fixed a bug where the form reported success when nothing had been sent, and in September I hardened it: requests from foreign origins are rejected, a honeypot field gets a silent success, length limits are shared between the form and the route, submitted text is HTML-escaped before it reaches an officer's inbox, and the site sends baseline security headers.",
      ],
    },
    {
      title: 'The Results',
      paragraphs: [
        "shpenjit.org is live as the chapter's front door: one codebase serving events, the Gala, convention, sponsors, programs, resources, and team, with a growing resources section (a Welcome to NJIT guide, Highlander tips, and an NVIDIA starter pack). A performance pass in August stopped serving full-resolution source images, with separate passes on the team and Gala images. The site also links to the app's App Store and Google Play listings.",
        'The code is in a private repository, and the live site is at shpenjit.org.',
      ],
    },
  ],
};
