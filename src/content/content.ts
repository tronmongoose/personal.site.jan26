export const content = {
  profile: {
    name: "Erik Huckle",
    tagline: "Product leader building agent infrastructure. VP Product at ConductorOne."
  },
  now: [
    "VP Product at ConductorOne. Identity security for humans and AI agents.",
    "Founder, Jerboa AI. Agent deployments for small and mid-size businesses.",
    "Publishing weekly at longliveagents.dev. An agent-run newsletter on agent operations.",
    "Building in public on YouTube: Erik Builds with AI."
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/erik-huckle",
    github: "https://github.com/tronmongoose",
    longliveagents: "https://longliveagents.dev",
    medium: "https://erik-huckle.medium.com/",
    twitter: "https://x.com/Beyourhuckberry",
    youtube: "https://www.youtube.com/@ErikBuildswithAI"
  },
  projects: [
    {
      title: "longliveagents.dev",
      url: "https://longliveagents.dev",
      summary: "Weekly newsletter researched, written, and published by an autonomous agent pipeline. Zero human gate since June 2026."
    },
    {
      title: "nemoclaw",
      url: "https://github.com/tronmongoose/nemoclaw-smb",
      summary: "Governed autonomy for short-term-rental operations. Hackathon build: an agent coordinates turnovers and stalled tasks under policy control."
    },
    {
      title: "this site",
      url: "https://github.com/tronmongoose/personal.site.jan26",
      summary: "Terminal-themed Next.js portfolio. The weekly digest section publishes from an autonomous agent pipeline."
    }
  ],
  writing: {
    rss: "https://medium.com/feed/@erik-huckle",
    curated: [
      {
        title: "B2B AI Security Agents — Request for Startup",
        url: "https://erik-huckle.medium.com/b2b-ai-security-agents-request-for-startup-02fa255e2968",
        date: "2024-12-29",
        excerpt: "A startup I think should exist in the world."
      },
      {
        title: "It’s Time to Change How We Think About Collaboration",
        url: "https://erik-huckle.medium.com/its-time-to-change-how-we-think-about-collaboration-eaa1f94285e6",
        date: "2020-03-12",
        excerpt: "Collaborating across a distributed ledger, a little before its time."
      },
      {
        title: "The Action Oriented Citizen: Civic Participation",
        url: "https://erik-huckle.medium.com/the-action-oriented-citizen-civic-participation-3a13f3ec0ffe",
        date: "2022-06-07",
        excerpt: "Exploring local civic involvement."
      }
    ]
  },
  linkedinPosts: [
    {
      title: "How SailPoint Built an AI-Ready Data Platform to Transform Identity Governance",
      url: "https://www.linkedin.com/pulse/how-sailpoint-built-ai-ready-data-platform-transform-identity-huckle-qkarc/?trackingId=pzxptUT3TtCrgGnPI4hB7A%3D%3D",
      date: "2025-10-09",
      summary: "Reflections on my time at SailPoint and what made our team successful",
      thumbnail: "/media/linkedin/post1.svg"
    },
    {
      title: "An Ode to Good Vibes - Coding in 2025",
      url: "https://www.linkedin.com/pulse/ode-good-vibes-coding-2025-erik-huckle-fzvxc/?trackingId=1aPbxhZKTjWKJuVfk5DGVg%3D%3D",
      date: "2025-07-12",
      summary: "My thoughts on the evolving landscape of vibe coding.",
      thumbnail: "/media/linkedin/post2.svg"
    },
  ],
  archive: {
    oncyber: {
      title: "Erik Huckle's Digital Museum",
      url: "https://oncyber.io/@ctspacepod",
      thumbnail: "/media/oncyber/cover.svg",
      summary: "An immersive 3D space from my web3 era. Digital art and interactive experiments."
    },
    seize: {
      title: "6529 profile",
      url: "https://6529.io/CryptoTron72",
      summary: "CryptoTron72 on 6529."
    }
  }
} as const;

export type Content = typeof content;
