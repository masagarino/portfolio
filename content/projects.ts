export type ProjectId = "soulstice" | "wyze" | "omni" | "yourplanna";

export type Project = {
  id: ProjectId;
  name: string;
  /** One-line label under the project name. */
  kind: string;
  /** Stage and case study colour. */
  color: string;
  /** Short description under the stage on the home page. */
  summary: string;
  /** Stack line under the summary. */
  stack: string;
  /** Shows the "Simplified demo with sample data" label. */
  isDemo: boolean;
  /** Case study header. */
  tagline: string;
  /** "The job" section. */
  job: string;
  /** "What I built" section. */
  built: string;
  role: string;
  builtWith: string;
  status: string;
  liveLink?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    id: "soulstice",
    name: "Soulstice",
    kind: "Headless Shopify store",
    color: "#F1C98F",
    summary:
      "A haircare store with a custom React front end. Shopify still runs checkout and orders behind it.",
    stack: "Hydrogen, React, GraphQL, Storefront API",
    isDemo: false,
    tagline:
      "A headless Shopify store for a haircare brand, built so the pages feel like an app.",
    job: "Give the brand full control over how its store looks and moves, without giving up Shopify’s checkout.",
    built:
      "A custom React storefront on Hydrogen that reads products from Shopify’s Storefront API. I built the cart, handled how data moves through the pages, and tuned them for speed. Shopify still runs checkout and orders.",
    role: "Shopify developer, freelance",
    builtWith: "Hydrogen, React, GraphQL, Storefront API",
    status: "Shipped",
  },
  {
    id: "wyze",
    name: "Wyze",
    kind: "Stock system for product kits",
    color: "#A9D8CB",
    summary:
      "A kit is only in stock when every part is. I replaced hand-kept kit counts with stock worked out from the parts, which ended overselling.",
    stack: "Shopify Admin API, webhooks, Functions, Node",
    isDemo: true,
    tagline:
      "Bundle stock for a smart-home kit, worked out from the parts instead of kept by hand.",
    job: "A kit that needs a hub, sensors and a camera was tracked as its own product. Hand-kept counts drifted from the parts, so the store oversold.",
    built:
      "Kit availability now comes from the lowest-stocked part, synced by inventory webhooks across Shopify and an external ERP. Orders split into part SKUs, and carts that mix kits and single items deduct correctly. I moved recalculation from page load to events, with quantities cached in metafields. This ended overselling and manual inventory upkeep.",
    role: "Shopify developer, freelance",
    builtWith:
      "Admin API, GraphQL, Inventory Levels API, webhooks, Shopify Flow, Functions, metafields, custom Node app",
    status: "Shipped",
  },
  {
    id: "omni",
    name: "Omni",
    kind: "AI agents for a UK retail group",
    color: "#B4CCF2",
    summary:
      "I’m building agents that handle follow-ups across the group’s stores. A person approves each message, and every step is recorded.",
    stack: "TypeScript, Next.js, Vercel, Stripe, n8n",
    isDemo: true,
    tagline:
      "An internal AI agent layer, used through Slack, for a UK group of online stores.",
    job: "Quell Workspaces sells office pods and workplace furniture across several stores. Follow-ups like failed payments were handled by hand, one inbox at a time.",
    built:
      "I’m the lead technical hire on the agent layer. An orchestrator agent routes work to defined skills and typed tools, with human approval and audit trails, across Shopify, Zoho CRM, Stripe, Xero and n8n. It handles failed payments, post-purchase care and B2B quote follow-up, with protection against contacting someone twice.",
    role: "AI automation engineer, contract",
    builtWith: "TypeScript, Next.js, Vercel",
    status: "Ongoing, since April 2026",
  },
  {
    id: "yourplanna",
    name: "YourPlanna",
    kind: "Town planning software",
    color: "#CDB4EC",
    summary:
      "I rebuilt the customer dashboard so it shows the right planning details for each Australian state.",
    stack: "Django, Next.js, Stripe, Airtable",
    isDemo: false,
    tagline:
      "Town planning software for Australian businesses, grown out of its no-code roots.",
    job: "The product had moved from Bubble and Airtable to a Django backend. It needed deeper data models and a dashboard that reflects each state’s planning rules.",
    built:
      "I extended the data models and retrieval logic in the Django backend, and turned a static dashboard into one that shows approved planning details for each state: NSW, VIC, QLD and SA. I also automated operations with Airtable, Pipedream and Pipedrive.",
    role: "Full-stack engineer, contract",
    builtWith: "Python, Django, Next.js, Stripe",
    status: "Live",
    liveLink: { href: "https://yourplanna.com.au", label: "Visit yourplanna.com.au" },
  },
];

export function isProjectId(value: string | null): value is ProjectId {
  return projects.some((p) => p.id === value);
}

export function getProject(id: ProjectId): Project {
  return projects.find((p) => p.id === id)!;
}

export function nextProject(id: ProjectId): Project {
  const index = projects.findIndex((p) => p.id === id);
  return projects[(index + 1) % projects.length];
}
