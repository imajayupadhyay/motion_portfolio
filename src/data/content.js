/**
 * Single source of truth for the portfolio content.
 *
 * This mirrors the JSON shape the Laravel backend will eventually return from
 * `GET {VITE_API_URL}/portfolio`. Until that endpoint exists, the app falls back
 * to this object (see src/services/api.js). Keep the keys in sync on both sides.
 */
export const content = {
  meta: {
    name: 'Shweta Nagpal',
    firstName: 'Shweta',
    lastName: 'Nagpal',
    role: 'IT Leadership & AI Governance',
    location: 'Chandigarh, India',
    timezone: 'Asia/Kolkata',
    available: true,
    availabilityNote: 'Open to advisory & collaboration',
  },

  // Rotating greetings for the preloader — Hindi, Punjabi, English, etc.
  greetings: [
    'Namaste',
    'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
    'नमस्ते',
    'Hello',
    'Bonjour',
    'مرحبا',
    'Shweta',
  ],

  hero: {
    eyebrow: 'Public-Sector IT · AI Governance',
    headlineTop: 'Shweta',
    headlineBottom: 'Nagpal',
    intro:
      'I build secure, compliant digital infrastructure for the Government of India — and steward the responsible adoption of AI across the public sector.',
    tags: ['Nodal Officer · AI Governance', 'Digital Transformation', 'Mission-Critical Systems'],
    portrait: '/photos/hero.jpg',
    portraitCaption: 'AI Conference & Workshop · Speaking on AI',
  },

  gallery: {
    label: 'In the field',
    title: 'Moments',
    intro: 'Conferences, recognitions and public-sector milestones — leadership in practice.',
    items: [
      { src: '/photos/speak.jpg', title: 'Speaking on AI & Automation', meta: 'AI Conference & Workshop · 2026' },
      { src: '/photos/panel.jpg', title: 'Transforming Industry 4.0', meta: 'Panel · The Future Workforce' },
      { src: '/photos/award.jpg', title: 'Recognised on stage', meta: 'Punjab School Education Board' },
      { src: '/photos/awardees.jpg', title: 'Among the honoured', meta: 'AI Conference · 2026' },
      { src: '/photos/forum.jpg', title: 'In dialogue', meta: 'Public-sector technology forum' },
      { src: '/photos/wd1.jpg', title: 'The spirit of womanhood', meta: "International Women's Day · BBMB" },
      { src: '/photos/wd2.jpg', title: 'Celebrating together', meta: 'BBMB · Chandigarh' },
      { src: '/photos/mentor.jpg', title: 'Community & mentorship', meta: 'Bhakra Beas Management Board' },
    ],
  },

  about: {
    label: 'About',
    statement:
      'Public-sector IT professional and designated Nodal Officer for AI Governance with over eight years managing enterprise systems and critical national power infrastructure.',
    emphasis: ['Nodal Officer for AI Governance', 'critical national power infrastructure'],
    badge: 'RESPONSIBLE AI · DIGITAL TRANSFORMATION · PUBLIC-SECTOR IT · ',
    facts: [
      { k: 'Based in', v: 'Chandigarh, India' },
      { k: 'Focus', v: 'AI Governance · e-Governance' },
      { k: 'Mandate', v: 'IndiaAI Mission · MeitY 2025' },
    ],
    body: [
      'My work sits where policy meets engineering: leading secure, compliant digital transformation, safeguarding mission-critical data centres, and overseeing strategic government procurement through CPPP and GeM.',
      'I align organisational strategy with national initiatives — the IndiaAI Mission and the MeitY AI Governance Guidelines 2025 — translating ethical frameworks into systems that millions quietly depend on.',
    ],
    signature: 'Designated Nodal Officer, AI Governance — BBMB, Ministry of Power',
  },

  stats: [
    { value: 8, suffix: '+', label: 'Years in public-sector IT' },
    { value: 3, suffix: '', label: 'National & state organisations' },
    { value: 2025, suffix: '', label: 'MeitY AI Governance mandate' },
    { value: 100, suffix: '%', label: 'Audit-compliant procurement' },
  ],

  expertise: {
    label: 'What I do',
    title: 'Capabilities',
    items: [
      {
        no: '01',
        title: 'AI Governance',
        text: 'Leading departmental compliance with the IndiaAI Mission and MeitY guidelines — responsible adoption, ethical frameworks, and public-sector AI deployment.',
      },
      {
        no: '02',
        title: 'Digital Transformation',
        text: 'Planning, building and maintaining software across the organisation with reliability, scalability and compliance to government standards.',
      },
      {
        no: '03',
        title: 'Critical Infrastructure',
        text: 'Managing IT for vital national water and power infrastructure — aligning systems with security, resilience and regulatory requirements.',
      },
      {
        no: '04',
        title: 'Government Procurement',
        text: 'Nodal officer for CPPP procurement; implemented eOffice and GeM to raise transparency and efficiency across public workflows.',
      },
      {
        no: '05',
        title: 'Stakeholder Coordination',
        text: 'Gathering requirements from multi-state stakeholders, defining roadmaps, and delivering iterative enhancements that hold up under audit.',
      },
      {
        no: '06',
        title: 'Team Leadership',
        text: 'Supervising cross-functional teams of developers and database engineers through change management in government organisations.',
      },
    ],
  },

  experience: {
    label: 'Experience',
    title: 'Where I have worked',
    roles: [
      {
        company: 'Bhakra Beas Management Board',
        org: 'Ministry of Power, Govt. of India',
        title: 'Assistant Engineer — Computer System',
        period: '2018 — Present',
        location: 'Chandigarh, India',
        points: [
          'Entrusted by the Chairman, BBMB to lead departmental compliance with the IndiaAI Mission and MeitY AI Governance Guidelines.',
          'Oversee planning, development and maintenance of key software applications across the organisation.',
          'Serve as implementing nodal officer for procurement through the Central Public Procurement Portal (CPPP).',
          'Implemented eOffice and GeM; supervise a cross-functional team and define the product roadmap.',
        ],
      },
      {
        company: 'Punjab State Transmission Corp.',
        org: 'PSTCL',
        title: 'Assistant Manager — IT',
        period: '2017 — 2018',
        location: 'Punjab, India',
        points: [
          'Supported IT operations for state power transmission, including enterprise applications and databases.',
          'Digitised workflows and strengthened reliability of IT systems for grid and administrative functions.',
        ],
      },
      {
        company: 'Tata Consultancy Services',
        org: 'DigiGov — Punjab Govt. · TCS JV',
        title: 'Systems Engineer',
        period: '2016 — 2017',
        location: 'Punjab, India',
        points: [
          'Built the Integrated Workflow & Document Management System (IWDMS) enabling e-files and real-time decision tracking.',
          'Converted paper-based processes to digital workflows with government officials, improving turnaround time.',
        ],
      },
    ],
  },

  education: {
    label: 'Education',
    items: [
      {
        degree: 'M.E. / M.Tech, Computer Science',
        school: 'Punjab Engineering College',
        place: 'Chandigarh',
        period: '2014 — 2016',
      },
      {
        degree: 'B.E. / B.Tech, Computer Science',
        school: 'Chitkara University',
        place: 'Himachal Pradesh',
        period: '2009 — 2013',
      },
    ],
  },

  skills: {
    label: 'Toolkit',
    groups: [
      {
        name: 'Governance & Policy',
        items: ['AI in Governance', 'e-Governance Platforms', 'Digital Public Goods', 'CPPP & GeM Compliance', 'Stakeholder Coordination'],
      },
      {
        name: 'Product & Delivery',
        items: ['Roadmapping', 'Requirements & SRS', 'User Research', 'Wireframing — Figma, InVision', 'Documentation — Notion'],
      },
      {
        name: 'Leadership',
        items: ['Cross-functional Management', 'Vendor Coordination', 'User Training', 'Change Management'],
      },
    ],
  },

  contact: {
    label: 'Contact',
    headline: "Let's build something that lasts.",
    text: 'Advisory on AI governance, public-sector digital transformation, or simply a conversation — my inbox is open.',
    email: 'mshwetan@gmail.com',
    phone: '+91 99024 25266',
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shweta-nagpal-15856239' },
  },

  nav: [
    { label: 'About', target: 'about' },
    { label: 'Work', target: 'experience' },
    { label: 'Expertise', target: 'expertise' },
    { label: 'Contact', target: 'contact' },
  ],
}

export default content
