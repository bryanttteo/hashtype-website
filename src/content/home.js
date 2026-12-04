// Verbatim transcription of content/home.md. Edit the .md first, then mirror it here.

export const home = {
  meta: {
    title: 'HashType | AI-First Automation for Singapore Businesses',
    description:
      'HashType redesigns your operations around AI, IoT and vision AI to cut cost, time and risk. Practical, deployable solutions. Book a discovery call.',
  },
  hero: {
    // Logo animation in the hero: true = scans in on load, then floats gently with a
    // light sweep every few seconds. Set to false to go back to the still logo.
    markMotion: true,
    eyebrow: 'AI-first automation · Singapore',
    heading: 'Run leaner, with work designed around AI.',
    body: "We don't digitise your old processes. We redesign them around what AI makes possible, then build the automation, sensors and vision systems that make them run.",
    primary: { label: 'Book a discovery call', to: '/contact' },
    secondary: { label: 'See our solutions', to: '/solutions' },
  },
  outcomes: {
    heading: 'What changes for your business',
    items: [
      {
        title: 'Lower cost',
        body: 'Automate the repetitive, multi-step work that eats staff hours, so your team spends its time where judgement matters.',
      },
      {
        title: 'Faster decisions',
        body: 'Turn equipment, site and camera data into live dashboards and alerts, so you act on problems as they happen, not at month end.',
      },
      {
        title: 'Less risk, easier compliance',
        body: 'Keep inspections, findings and actions in one place, with a clear record of who did what and when.',
      },
    ],
  },
  solutionsTeaser: {
    heading: 'Solutions that fit how you work',
    body: 'Five ways we put AI to work, from custom business applications to AI agents that handle tasks end to end.',
    list: [
      { label: 'Bespoke Business Applications', to: '/solutions#bespoke' },
      { label: 'Digital Enablement', to: '/solutions#digital-enablement' },
      { label: 'Intelligence via IoT', to: '/solutions#iot' },
      { label: 'Vision AI', to: '/solutions#vision-ai' },
      { label: 'Agentic Automation', to: '/solutions#agentic-automation' },
    ],
    link: { label: 'Explore solutions', to: '/solutions' },
  },
  industriesStrip: {
    heading: 'Built for the industries we know',
    list: [
      { label: 'Supply Chain & Logistics', to: '/projects#supply-chain-logistics' },
      { label: 'Manufacturing', to: '/projects#manufacturing' },
      { label: 'Offshore & Marine', to: '/projects#offshore-marine' },
      { label: 'Industrial Services', to: '/projects#industrial-services' },
      { label: 'Real Estate & Construction', to: '/projects#real-estate-construction' },
      { label: 'Retail, F&B & Hospitality', to: '/projects#retail-fnb-hospitality' },
    ],
    link: { label: 'Find your project', to: '/projects' },
  },
  grants: {
    heading: 'Grant support',
    label: 'Grants',
    body: 'We help you prepare applications for the EDGE Grant from Enterprise Singapore and the NTUC Company Training Committee (CTC) Grant, which can co-fund eligible automation and transformation projects.',
  },
  closing: {
    heading: 'Start with a short conversation',
    body: "Tell us where the work piles up. We'll show you what an AI-first version could look like.",
    primary: { label: 'Book a discovery call', to: '/contact' },
  },
}
