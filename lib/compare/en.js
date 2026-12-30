// English copy for /resources/compare-ai-app-builders/. Facts verified 9 December 2026.
// Every competitor claim comes from that company's own website, pricing page or docs.
// Other languages: lib/compare/{lang}.js with the same shape (see lib/compare/index.js).
// Placeholders: {date} = verified date, {link} = inline link. Keep them, product names and URLs unchanged.

export const VERIFIED_ISO = "2026-12-09";

const en = {
  ui: {
  "eyebrow": "Compare AI app builders",
  "h1Prefix": "Think4Ever vs ",
  "h1Highlight": "Bolt, Lovable, Emergent, Vercel v0, Rocket.new and Replit",
  "dateLabel": "9 December 2026",
  "verifiedIntro": "Last verified: {date}. Every competitor fact on this page comes from that company's own website, pricing page or documentation on that date.",
  "summaryTitle": "Summary",
  "summaryIntro": "All seven products can build an app from a plain-language prompt and host it. Think4Ever is the only one whose website describes turning an idea or an existing codebase into a living blueprint of the whole system, auditing code from any platform for production readiness, and giving any coding agent that reviewed blueprint as context.",
  "capabilityTitle": "Capability comparison",
  "capabilityIntro": "\"Not stated\" means the company's own website and documentation did not describe the capability when checked on {date}.",
  "capabilityCaption": "Think4Ever compared with six AI app builders, verified {date}",
  "capabilityColumn": "Capability",
  "yes": "Yes",
  "notStated": "Not stated",
  "rocketNote": "Rocket.new has told its users that it will shut down on 31 December 2026, asked them to download their code and data before then, and stopped selling new plans ({link}).",
  "rocketLinkLabel": "TechCrunch",
  "differencesTitle": "What Think4Ever does beyond building and hosting",
  "fitTitle": "When another tool may fit better",
  "pricingTitle": "Pricing at a glance",
  "pricingIntro": "Credits measure different work on each platform, so compare pricing models rather than per-credit prices.",
  "pricingCaption": "Free and entry paid plans, verified {date}",
  "pricingColumns": [
    "Product",
    "Free plan",
    "Entry paid plan",
    "Pricing model"
  ],
  "faqTitle": "Frequently asked questions",
  "sourcesTitle": "Sources and method",
  "sourcesIntro": "Each competitor fact comes from that company's own website, pricing page or documentation, read on {date}. Products change often; check the linked pages for current details.",
  "disclaimer": "Think4Ever is not affiliated with Bolt, Lovable, Emergent, Vercel v0, Rocket.new or Replit. All product names belong to their owners and are used only to identify the products compared. Last verified {date}.",
  "metaTitle": "Think4Ever vs Lovable, Bolt, v0, Replit, Emergent and Rocket",
  "metaDescription": "Think4Ever compared with Bolt, Lovable, Emergent, v0, Rocket.new and Replit: code audit, existing codebases, pricing and hosting, with dated sources.",
  "ogTitle": "Think4Ever vs AI app builders: Bolt, Lovable, Emergent, Vercel v0, Rocket.new, Replit",
  "ogDescription": "Capability-by-capability comparison, verified against each company's own website on {date}."
},

  // cells[0] = Think4Ever, then Bolt, Lovable, Emergent, Vercel v0, Rocket.new, Replit
  productNames: [
  "Think4Ever",
  "Bolt",
  "Lovable",
  "Emergent",
  "Vercel v0",
  "Rocket.new",
  "Replit"
],

  summaryPoints: [
  {
    "title": "Living blueprint",
    "text": "Think4Ever keeps a reviewable model of roles, workflows, rules, data, architecture and screens. The app builders plan one change at a time."
  },
  {
    "title": "Existing code",
    "text": "Think4Ever maps an existing codebase into that blueprint. None of the six app builders describes doing this."
  },
  {
    "title": "Production readiness",
    "text": "Think4Ever audits code against 39 checks in nine pillars, not security alone."
  },
  {
    "title": "Any coding agent",
    "text": "Claude Code, Cursor, Codex and Windsurf get the reviewed blueprint through Think4Ever's MCP server."
  },
  {
    "title": "Pricing",
    "text": "no subscription, and bring-your-own model keys on every plan, including Free."
  }
],

  capabilityRows: [
  {
    "label": "Build an app from a prompt",
    "cells": [
      "Yes",
      "Yes",
      "Yes",
      "Yes",
      "Yes",
      "Yes",
      "Yes"
    ]
  },
  {
    "label": "Living blueprint of the whole system, kept with the code",
    "cells": [
      "Yes: roles, workflows, rules, data, architecture and screens",
      "Plan mode for each change",
      "Plan mode for each change",
      "Plan and build modes",
      "Plan approval for each change",
      "Product requirement documents and plans",
      "Plan mode for each change"
    ]
  },
  {
    "label": "Map existing code into a system model",
    "cells": [
      "Yes",
      "Not stated",
      "Not stated",
      "Not stated",
      "Not stated",
      "Not stated",
      "Not stated"
    ]
  },
  {
    "label": "Import existing code",
    "cells": [
      "Public GitHub URL, ZIP file or connected repository",
      "GitHub repository",
      "ZIP file or other platforms; no GitHub import",
      "Not stated",
      "GitHub repository or ZIP file",
      "Repository (Next.js)",
      "GitHub or GitLab (early access)"
    ]
  },
  {
    "label": "Impact shown before a change runs",
    "cells": [
      "Yes",
      "Not stated",
      "Yes, in plan mode",
      "Not stated",
      "Not stated",
      "Not stated",
      "Not stated"
    ]
  },
  {
    "label": "Code audit",
    "cells": [
      "Production readiness: 39 checks in nine pillars, on code from any platform",
      "Security audit",
      "Security checks",
      "Not stated",
      "Security check of changed code",
      "Not stated",
      "Security scan"
    ]
  },
  {
    "label": "Context for external coding agents",
    "cells": [
      "Reviewed blueprint through MCP for Claude Code, Cursor, Codex and Windsurf",
      "MCP client only",
      "MCP server to manage projects",
      "Not stated",
      "MCP server to create and edit",
      "Not stated",
      "MCP server"
    ]
  },
  {
    "label": "Bring your own model keys",
    "cells": [
      "Every plan, including Free",
      "Not stated",
      "Not stated",
      "Not stated",
      "Custom models on Enterprise",
      "Not stated",
      "Not stated"
    ]
  },
  {
    "label": "Roles beyond developers",
    "cells": [
      "Product managers, architects, developers, QA and compliance, business leaders, consulting partners",
      "Team and project roles",
      "Owner, admin, editor, viewer",
      "Role-based access on Business",
      "Role-based access on Enterprise",
      "Admin, creator, viewer",
      "Collaborators and groups"
    ]
  },
  {
    "label": "Code export or Git sync",
    "cells": [
      "Yes; customers can export and host anywhere",
      "Two-way GitHub sync",
      "Two-way Git sync",
      "GitHub sync",
      "GitHub sync",
      "GitHub or ZIP (paid plans)",
      "Pull requests to GitHub or GitLab"
    ]
  },
  {
    "label": "Built-in hosting",
    "cells": [
      "Yes, at a .thinkapp.ai address with HTTPS. Publishes web apps today: Next.js, React (Vite) and React with a Python server, connected to your own Supabase or MongoDB database",
      "Yes",
      "Yes",
      "Yes",
      "Yes, on Vercel",
      "Yes",
      "Yes"
    ]
  },
  {
    "label": "Native mobile apps",
    "cells": [
      "Designs and codes them, including Flutter; does not host them",
      "Yes, with Expo",
      "Not stated",
      "Yes, with Expo",
      "Not stated",
      "Yes, with Flutter",
      "Yes, iOS and Android"
    ]
  },
  {
    "label": "Private or dedicated deployment",
    "cells": [
      "Private deployment on Think Blue",
      "Dedicated infrastructure",
      "Not stated",
      "Your own cloud (VPC)",
      "Separate infrastructure for Enterprise",
      "Not stated",
      "Single-tenant option"
    ]
  },
  {
    "label": "Pricing model",
    "cells": [
      "Credit packs, no subscription",
      "Monthly subscription with tokens",
      "Monthly subscription with credits",
      "Monthly subscription with credits",
      "Per-user monthly subscription with credits",
      "Monthly subscription with credits",
      "Monthly subscription with credits"
    ]
  }
],

  differences: [
  {
    "title": "A living blueprint, not a plan for each change",
    "text": "Bolt, Lovable, Vercel v0 and Replit plan the change in front of them. Think4Ever keeps a reviewable blueprint of roles, workflows, rules, data, architecture and screens, shows the impact of a change before anything runs, and enforces approved intent before code is executed."
  },
  {
    "title": "Starts from the code you already have",
    "text": "Several app builders import code so you can keep building on it. Think4Ever maps an existing codebase into the living blueprint, so a team can see how a system works before changing it."
  },
  {
    "title": "Production readiness, not security alone",
    "text": "Think4Ever audits code against 39 checks in nine pillars: security; configuration and environment; reliability and error handling; data and database; observability; performance and scalability; build, deploy and operations; testing and quality; and privacy and compliance. Each finding cites the files and lines behind it, and the result is a 0 to 100 score graded A to E. The audit works on code built on any platform."
  },
  {
    "title": "Understand in Think4Ever, code anywhere",
    "text": "Claude Code, Cursor, Codex, Windsurf and other MCP clients get the same reviewed system context from Think4Ever, so every agent works from the approved blueprint."
  },
  {
    "title": "Built for the whole delivery team",
    "text": "Think4Ever is designed for product managers, software architects, developers, QA and compliance teams, business leaders and consulting partners, each with their own way into the same blueprint."
  },
  {
    "title": "Your keys and your code",
    "text": "Bring your own model keys on every plan, including Free, and export your code to host anywhere."
  }
],

  fitNotes: [
  {
    "title": "Building and running a mobile app in one place",
    "text": "Think4Ever designs and codes mobile apps, including Flutter, but does not host them. Replit builds iOS and Android apps, Bolt and Emergent use Expo, and Rocket.new uses Flutter."
  },
  {
    "title": "One-click hosting for many frameworks",
    "text": "every app builder in this comparison hosts apps out of the box; Think4Ever publishes web apps built with Next.js, React (Vite) and React with a Python server today, and the database stays in your own Supabase or MongoDB."
  }
],

  pricingRows: [
  {
    "name": "Think4Ever",
    "free": "1 project, 500 one-time credits, your own model keys",
    "entry": "$25 credit pack: 500 credits, up to 10 projects; each project uses 90 credits a month",
    "model": "Credit packs, no subscription"
  },
  {
    "name": "Bolt",
    "free": "1M tokens a month",
    "entry": "Pro, $25 a month: 10M tokens",
    "model": "Subscription with tokens"
  },
  {
    "name": "Lovable",
    "free": "5 build credits a day",
    "entry": "Pro, $25 a month: 100 credits",
    "model": "Subscription with credits"
  },
  {
    "name": "Emergent",
    "free": "10 credits a month",
    "entry": "Standard, $20 a month: 100 credits",
    "model": "Subscription with credits"
  },
  {
    "name": "Vercel v0",
    "free": "7 messages a day",
    "entry": "Plus, priced per user per month",
    "model": "Per-user subscription with credits"
  },
  {
    "name": "Rocket.new",
    "free": "20 one-time credits",
    "entry": "Pro, $25 a month: 100 credits",
    "model": "Subscription with credits"
  },
  {
    "name": "Replit",
    "free": "Free Mode",
    "entry": "Core, $20 a month",
    "model": "Subscription with credits"
  }
],

  faq: [
  {
    "q": "How is Think4Ever different from AI app builders such as Bolt, Lovable, Emergent, Vercel v0, Rocket.new and Replit?",
    "a": "All of these products can build an app from a prompt and host it. Think4Ever also turns an idea or an existing codebase into a living blueprint of the whole system (roles, workflows, rules, data, architecture and screens), audits code from any platform against a 39-check production-readiness checklist in nine pillars, and gives external coding agents such as Claude Code, Cursor, Codex and Windsurf that reviewed blueprint as context."
  },
  {
    "q": "Can Think4Ever analyze an existing codebase?",
    "a": "Yes. Think4Ever imports a public GitHub URL, a ZIP file or a connected repository and maps the code into a reviewable living blueprint. None of Bolt, Lovable, Emergent, Vercel v0, Rocket.new or Replit describes mapping existing code into a system model on its own website as of 9 December 2026."
  },
  {
    "q": "What does the Think4Ever production-readiness audit check?",
    "a": "The audit runs 39 checks in nine pillars: security; configuration and environment; reliability and error handling; data and database; observability; performance and scalability; build, deploy and operations; testing and quality; and privacy and compliance. Each check is marked passed, warning, failed or not applicable, with the files and lines behind each finding, and the result is a 0 to 100 score graded A to E. It works on code built on any platform."
  },
  {
    "q": "Does Think4Ever work with Claude Code, Cursor and Codex?",
    "a": "Yes. Through its MCP server, Think4Ever gives Claude Code, Cursor, Codex, Windsurf and other MCP clients the same reviewed system context, so every agent works from the approved blueprint. Think4Ever describes this as: understand in Think4Ever, code anywhere."
  },
  {
    "q": "How is Think4Ever priced?",
    "a": "Think4Ever has no subscription. Think Free includes 1 project and 500 one-time credits. Think New credit packs start at $25 for 500 credits and allow up to 10 projects. Think Big packs start at $180 for 3,000 credits for up to 25 users. Each project uses 90 credits a month. Bring-your-own model keys are supported on every plan, including Free."
  },
  {
    "q": "Do I own the code I build or import in Think4Ever?",
    "a": "Yes. Customers can export their code and host it outside Think4Ever."
  }
],

  // Product names stay; translate link labels only. URLs unchanged.
  sources: [
  {
    "name": "Think4Ever",
    "links": [
      {
        "href": "https://think4ever.com/",
        "label": "home"
      },
      {
        "href": "https://think4ever.com/price/",
        "label": "pricing"
      },
      {
        "href": "https://think4ever.com/blog/from-prototype-to-production-think4ever-hardening/",
        "label": "production hardening"
      }
    ]
  },
  {
    "name": "Bolt",
    "links": [
      {
        "href": "https://bolt.new/pricing",
        "label": "pricing"
      },
      {
        "href": "https://support.bolt.new/building/security.md",
        "label": "security audit"
      },
      {
        "href": "https://support.bolt.new/integrations/mcp.md",
        "label": "MCP"
      },
      {
        "href": "https://support.bolt.new/reference/supported-technologies.md",
        "label": "supported technologies"
      }
    ]
  },
  {
    "name": "Lovable",
    "links": [
      {
        "href": "https://lovable.dev/pricing",
        "label": "pricing"
      },
      {
        "href": "https://docs.lovable.dev/features/plan-mode.md",
        "label": "plan mode"
      },
      {
        "href": "https://docs.lovable.dev/features/projects/import-project.md",
        "label": "import"
      },
      {
        "href": "https://docs.lovable.dev/integrations/lovable-mcp-server.md",
        "label": "MCP server"
      },
      {
        "href": "https://docs.lovable.dev/introduction/lovable-for-enterprise.md",
        "label": "enterprise"
      }
    ]
  },
  {
    "name": "Emergent",
    "links": [
      {
        "href": "https://emergent.sh/",
        "label": "home"
      },
      {
        "href": "https://emergent.sh/pricing",
        "label": "pricing"
      },
      {
        "href": "https://emergent.sh/enterprise",
        "label": "enterprise"
      }
    ]
  },
  {
    "name": "Vercel v0",
    "links": [
      {
        "href": "https://v0.app/pricing",
        "label": "pricing"
      },
      {
        "href": "https://v0.app/docs/git-import",
        "label": "Git import"
      },
      {
        "href": "https://v0.app/docs/security-check",
        "label": "security check"
      },
      {
        "href": "https://v0.app/docs/api/v2/guides/mcp-server",
        "label": "MCP server"
      }
    ]
  },
  {
    "name": "Rocket.new",
    "links": [
      {
        "href": "https://www.rocket.new/",
        "label": "home"
      },
      {
        "href": "https://www.rocket.new/pricing",
        "label": "pricing"
      },
      {
        "href": "https://docs.rocket.new/build/overview/",
        "label": "build overview"
      }
    ]
  },
  {
    "name": "Replit",
    "links": [
      {
        "href": "https://replit.com/",
        "label": "home"
      },
      {
        "href": "https://replit.com/pricing",
        "label": "pricing"
      },
      {
        "href": "https://docs.replit.com/learn/plan-vs-build-mode.md",
        "label": "plan mode"
      },
      {
        "href": "https://docs.replit.com/chat/connect-through-mcp.md",
        "label": "MCP"
      }
    ]
  }
],
};

export default en;

export const PAGE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://think4ever.com/resources/compare-ai-app-builders/#article",
      "headline": "Think4Ever vs Bolt, Lovable, Emergent, Vercel v0, Rocket.new and Replit",
      "description": "A dated, sourced comparison of Think4Ever with six AI app builders.",
      "datePublished": "2026-12-09",
      "dateModified": "2026-12-09",
      "image": ["https://think4ever.com/images/opengraph-image.jpg"],
      "inLanguage": "en",
      "author": {
        "@type": "Organization",
        "name": "Think4Ever",
        "url": "https://think4ever.com/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Think4Ever",
        "url": "https://think4ever.com/"
      },
      "mainEntityOfPage": "https://think4ever.com/resources/compare-ai-app-builders/",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Think4Ever",
          "url": "https://think4ever.com/",
          "applicationCategory": "DeveloperApplication"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Bolt",
          "url": "https://bolt.new/"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Lovable",
          "url": "https://lovable.dev/"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Emergent",
          "url": "https://emergent.sh/"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Vercel v0",
          "url": "https://v0.app/"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Rocket.new",
          "url": "https://www.rocket.new/"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Replit",
          "url": "https://replit.com/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://think4ever.com/resources/compare-ai-app-builders/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How is Think4Ever different from AI app builders such as Bolt, Lovable, Emergent, Vercel v0, Rocket.new and Replit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All of these products can build an app from a prompt and host it. Think4Ever also turns an idea or an existing codebase into a living blueprint of the whole system (roles, workflows, rules, data, architecture and screens), audits code from any platform against a 39-check production-readiness checklist in nine pillars, and gives external coding agents such as Claude Code, Cursor, Codex and Windsurf that reviewed blueprint as context."
          }
        },
        {
          "@type": "Question",
          "name": "Can Think4Ever analyze an existing codebase?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Think4Ever imports a public GitHub URL, a ZIP file or a connected repository and maps the code into a reviewable living blueprint. None of Bolt, Lovable, Emergent, Vercel v0, Rocket.new or Replit describes mapping existing code into a system model on its own website as of 9 December 2026."
          }
        },
        {
          "@type": "Question",
          "name": "What does the Think4Ever production-readiness audit check?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The audit runs 39 checks in nine pillars: security; configuration and environment; reliability and error handling; data and database; observability; performance and scalability; build, deploy and operations; testing and quality; and privacy and compliance. Each check is marked passed, warning, failed or not applicable, with the files and lines behind each finding, and the result is a 0 to 100 score graded A to E. It works on code built on any platform."
          }
        },
        {
          "@type": "Question",
          "name": "Does Think4Ever work with Claude Code, Cursor and Codex?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Through its MCP server, Think4Ever gives Claude Code, Cursor, Codex, Windsurf and other MCP clients the same reviewed system context, so every agent works from the approved blueprint. Think4Ever describes this as: understand in Think4Ever, code anywhere."
          }
        },
        {
          "@type": "Question",
          "name": "How is Think4Ever priced?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Think4Ever has no subscription. Think Free includes 1 project and 500 one-time credits. Think New credit packs start at $25 for 500 credits and allow up to 10 projects. Think Big packs start at $180 for 3,000 credits for up to 25 users. Each project uses 90 credits a month. Bring-your-own model keys are supported on every plan, including Free."
          }
        },
        {
          "@type": "Question",
          "name": "Do I own the code I build or import in Think4Ever?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Customers can export their code and host it outside Think4Ever."
          }
        }
      ]
    }
  ]
};
