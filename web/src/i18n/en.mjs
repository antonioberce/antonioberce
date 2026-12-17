// English (British) texts. The structure mirrors src/i18n/es.mjs, which is the reference.
const LINKEDIN = 'https://www.linkedin.com/in/antonio-rodriguez-berceruelo';
const GITHUB = 'https://github.com/antonioberce';
const EMAIL = 'antonioberce@gmail.com';

export default {
  lang: 'en',
  locale: 'en_GB',
  langNames: { es: 'Español', en: 'English' },
  skip: 'Skip to content',
  homeLabel: 'Berceon, home',
  navLabel: 'Main',
  menuLabel: 'Menu',
  switchLabel: 'Leer esta página en español',
  allProducts: 'View all products',
  futureTitle: 'Future lines',
  links: { linkedin: LINKEDIN, github: GITHUB, email: EMAIL },

  routes: {
    home: '/en/',
    products: '/en/products/',
    core: '/en/products/core/',
    desk: '/en/products/desk/',
    docs: '/en/products/docs/',
    journal: '/en/journal/',
    cases: '/en/case-studies/',
    about: '/en/about/',
    contact: '/en/contact/',
    legal: '/en/legal/legal-notice/',
    privacy: '/en/legal/privacy/',
    system: '/en/design-system/',
  },

  nav: { products: 'Products', journal: 'Journal', cases: 'Case studies', about: 'About Berceon', contact: 'Contact' },

  status: { functional: 'Functional', prototype: 'Prototype', future: 'Future line', editorial: 'Editorial' },

  products: {
    desk: { name: 'Desk', short: 'Productivity and intelligent organisation.' },
    core: { name: 'Core', short: 'Financial control, automation and intelligence.' },
    docs: { name: 'Docs', short: 'Document intelligence with human review.' },
    flow: { name: 'Flow', short: 'Process automation.' },
    insights: { name: 'Insights', short: 'Analytics and data.' },
    labs: { name: 'Labs', short: 'Research and experimentation.' },
    journal: { name: 'Journal', short: 'Articles, analysis and ideas.' },
  },

  footer: {
    tagline: 'Technology at the service of business. Tools for financial intelligence, productivity, data and automation.',
    products: 'Products',
    more: 'More',
    legal: 'Legal notice',
    privacy: 'Privacy and cookies',
    note: 'An independent project by Antonio Rodríguez Berceruelo. Not an incorporated company.',
  },

  /* ---------- Visuals (all data is fictitious) ---------- */
  visuals: {
    eco: {
      aria: 'Overview of the Berceon ecosystem: Desk, Core and Docs, and the Flow, Insights, Labs and Journal lines.',
      title: 'Ecosystem',
      tasks: [
        ['Finalise the cash forecast', '09:30', true],
        ['Prepare the product meeting', '12:00', false],
        ['Review the assistant’s draft', '16:30', false],
      ],
      flow: ['Banks', 'Matching', 'Cash'],
      coreNote: 'Architecture in design.',
      doc: [['Date', '14/01/2027'], ['Total', '€1,284.60'], ['Due', '13/02/2027']],
      rail: [['Flow', 'Automation'], ['Insights', 'Data'], ['Labs', 'Research'], ['Journal', 'Ideas', true]],
    },
    desk: {
      aria: 'Illustrative representation of Berceon Desk with fictitious data: a view of the day with priorities, working blocks and a goal.',
      who: 'Fictitious data',
      nav: ['Today', 'Calendar', 'Goals', 'Notes', 'Lists'],
      areasTitle: 'Areas',
      areas: ['Work', 'Projects', 'Personal'],
      today: 'Today',
      date: 'Thursday, 14 January',
      prioTitle: 'Priorities',
      prioCount: '1 of 3',
      tasks: [
        ['Finalise the cash forecast', '09:30', true],
        ['Prepare the product meeting', '12:00', false],
        ['Review the assistant’s draft', '16:30', false],
      ],
      dayTitle: 'Working day',
      blocks: [['Work', '09:00 – 17:00'], ['Projects', '17:30 – 20:00']],
      goalTitle: 'Quarterly goal',
      goal: 'Publish the first guide',
      goalSteps: '4 of 7 steps',
    },
    core: {
      aria: 'Conceptual diagram of the planned Berceon Core architecture, in four layers: sources, data core, modules and oversight.',
      layers: [
        { title: 'Sources', nodes: [['Banks', 'Open Banking', 'dash'], ['Accounting', 'ERP', 'dash'], ['Files', 'CSV · PDF', 'dash']] },
        { title: 'Data core', nodes: [['Entities', '', 's'], ['Accounts', '', 's'], ['Transactions', '', 's'], ['Invoices', '', 's']] },
        { title: 'Modules', nodes: [['Banking'], ['Reconciliation', '', 'k'], ['Receivables'], ['Payments'], ['Cash flow'], ['Invoicing'], ['Risk'], ['Reporting']] },
        { title: 'Oversight', nodes: [['Explainable rules', '', 's'], ['Human review', '', 's'], ['Audit trail', '', 's'], ['Assistant', '', 's']] },
      ],
    },
    docs: {
      aria: 'Outline of Berceon Docs with a fictitious document: from an invoice to extracted fields, showing which ones a person should review.',
      paperTitle: 'Invoice',
      paperMeta: ['No. F-2027-0042', '14/01/2027'],
      lines: [['Supplier', 'Albor Ltd', false], ['Net amount', '€1,061.65', false], ['VAT 21%', '€222.95', false], ['Total', '€1,284.60', true]],
      arrow: 'Reading',
      fieldsTitle: 'Extracted fields',
      fields: [['Supplier', 'Albor Ltd', 'ok'], ['Date', '14/01/2027', 'ok'], ['Total', '€1,284.60', 'ok'], ['Due date', '13/02/2027', 'rev']],
      states: { ok: 'Read', rev: 'Review' },
      fieldsNote: 'Example using a fictitious document.',
    },
  },

  /* ---------- Home ---------- */
  home: {
    title: 'Berceon — Technology at the service of business',
    description: 'Berceon brings together tools for financial intelligence, productivity, data and automation, designed to solve real business problems.',
    hero: {
      kicker: 'Technology at the service of business',
      title: 'Technology for a <em>smarter</em> way of working.',
      lead: 'Berceon brings together tools for financial intelligence, productivity, data and automation, designed to solve real business problems.',
      primary: 'Explore the products',
      secondary: 'Discover Berceon',
      note: 'An independent project under construction. Each product states its actual status: functional, prototype or future line.',
    },
    eco: {
      kicker: 'The ecosystem',
      title: 'Seven lines of work and one shared view of technology.',
      lead: 'Each line starts from a specific problem and shares the same principles as the rest: clear data, automation under control and decisions overseen by people.',
      rows: [
        ['desk', 'Desk', 'Productivity and intelligent organisation: tasks, calendar, goals and AI assistants in a single workspace.', 'functional'],
        ['core', 'Core', 'Financial control, automation and intelligence: banks, reconciliation, receivables, payments and treasury on a modular platform.', 'future'],
        ['docs', 'Docs', 'Document intelligence: reading, extracting and generating documents with human review.', 'prototype'],
        [null, 'Flow', 'Process automation with steps, rules and checkpoints.', 'future'],
        [null, 'Insights', 'Analytics and data to understand what is happening and decide better.', 'future'],
        [null, 'Labs', 'Research and experimentation, with a method and published results.', 'future'],
        ['journal', 'Journal', 'Articles, analysis and ideas on business, finance and technology.', 'editorial'],
      ],
    },
    core: {
      title: 'A modular financial platform, designed from scratch.',
      lead: 'Core will bring banks, reconciliation, receivables, payments and cash forecasting together in modules that share a single data model. Today it is an architecture in design: there is no product available and no committed dates.',
      ticks: ['Independent modules on a common data core.', 'Explainable rules and human review for every sensitive decision.', 'Developed with synthetic data and simulated bank connectors.'],
      cta: 'See the architecture',
      caption: 'Conceptual diagram of the planned architecture. It does not represent an available product.',
    },
    desk: {
      title: 'Your work, your calendar and your goals on one desk.',
      lead: 'Desk is a personal workspace that brings together tasks, calendar, notes and goals, and lets AI assistants prepare the work while you decide. It is Berceon’s first application and is in daily use.',
      ticks: ['Three priorities a day and a working day organised in blocks.', 'Goals with steps, deliverables and follow-up.', 'Connected assistants propose; you approve.'],
      cta: 'About Desk',
      caption: 'Illustrative representation with fictitious data. The application is for personal use and is not open to the public.',
    },
    docs: {
      title: 'Documents that are read, checked and understood.',
      lead: 'Docs groups Berceon’s document intelligence components: reading photographs and PDFs, extracting data while flagging what a person should review, and generating documents ready to share.',
      ticks: ['Each extracted value shows whether it was read with confidence or needs review.', 'Today these are components in use within Desk; it is not yet a standalone product.'],
      cta: 'About Docs',
      caption: 'Outline of how it works, using a fictitious document.',
    },
    future: {
      kicker: 'Future lines',
      title: 'What comes next.',
      lead: 'Three lines that exist today as capabilities within Desk. They will become products in their own right once they work on their own; until then, no dates and no promises.',
      items: [
        ['Flow', 'Process automation with steps, rules and human checkpoints.', 'Scheduled tasks and assignments to assistants in Desk.'],
        ['Insights', 'Analytics that turn day-to-day activity into useful information.', 'Summaries and metrics within Desk.'],
        ['Labs', 'Research and experimentation with a measurement protocol.', 'Internal notes; results will be published in the Journal.'],
      ],
      today: 'Today:',
    },
    method: {
      kicker: 'How it is built',
      title: 'Four rules that are not up for negotiation.',
      items: [
        ['The problem before the technology', 'Each product starts from a real process that costs time or causes errors. No problem, no product.'],
        ['Automate without losing control', 'The machine prepares, proposes and checks. The decisions that matter go through a person and leave a record.'],
        ['Only what has been measured', 'No invented metrics. Each result states whether it is measured, estimated or a hypothesis.'],
        ['Independence and fictitious data', 'Original code, synthetic data in every demonstration and no third-party information.'],
      ],
    },
    journal: {
      kicker: 'Berceon Journal',
      title: 'Ideas on business, finance and technology.',
      lead: 'In-depth articles, written with care and with verifiable sources.',
      cta: 'Go to the Journal',
    },
    creator: {
      kicker: 'Who is behind it',
      quote: 'Berceon is a personal project: it is designed and built by <em>one person</em>.',
      body: [
        'I am Antonio Rodríguez Berceruelo. I work in financial operations and data, and I build Berceon outside working hours to explore how technology can solve real business problems.',
        'Berceon is not an incorporated company and has no customers or employees. It is an independent technology brand under construction, and this website describes its status as it is.',
      ],
      role: 'Creator of Berceon',
      about: 'About Berceon',
    },
    cta: {
      kicker: 'Contact',
      title: 'Shall we talk?',
      lead: 'If you would like to discuss an idea, a product or a professional opportunity, write to me directly. I reply personally.',
      primary: 'Get in touch',
      secondary: ['LinkedIn', LINKEDIN],
    },
  },

  /* ---------- Products (index) ---------- */
  productsPage: {
    title: 'Products',
    description: 'The Berceon ecosystem: Desk, Core and Docs, and the future lines Flow, Insights and Labs. Each product states its actual status.',
    kicker: 'Products',
    h1: 'An ecosystem that grows one product at a time.',
    lead: 'Berceon is built piece by piece. Some pieces work today, others are being tested and others are, for now, a direction of work. This page makes clear which is which.',
    legendTitle: 'Three statuses, and only three',
    legend: [
      ['functional', 'It exists, it works and it is in use. It may be for personal use and not open to the public.'],
      ['prototype', 'Some pieces work, but they do not yet form a complete product.'],
      ['future', 'A direction of work. No screenshots, no dates and no sign-in button.'],
    ],
    more: 'View product',
  },

  /* ---------- Product pages ---------- */
  product: {
    labels: {
      status: 'Status', audience: 'Who it is for', availability: 'Availability', origin: 'Origin',
      problem: 'The problem', today: 'What it does today', vision: 'Where it is heading', related: 'In the ecosystem',
      now: 'Now', next: 'Next', later: 'Later', modules: 'Planned modules', principles: 'Design principles',
    },
    desk: {
      title: 'Berceon Desk',
      description: 'Berceon Desk is a personal workspace that brings together tasks, calendar, notes and goals, with AI assistants that propose and a person who decides.',
      status: 'functional',
      letter: 'D',
      h1: 'Your work, your calendar and your goals on one desk.',
      lead: 'Desk is a personal workspace that brings together tasks, calendar, notes and goals, and lets AI assistants prepare the work while you decide.',
      cta: ['Ask about Desk', 'contact'],
      demo: ['Try the demo', 'https://desk-demo.berceon.es/'],
      facts: [
        ['status', 'Functional, in daily use'],
        ['audience', 'Professionals who organise their own work'],
        ['availability', 'Personal use. Public demo with fictitious data'],
        ['origin', 'Built in-house. Formerly “Oficina de Antonio”'],
      ],
      caption: 'Real screenshots of the application in a local test environment, with fictitious data.',
      shots: {
        desktop: 'Screenshot of Berceon Desk on desktop: the “Today” view with the priorities, the day’s timeline and the working blocks. Fictitious data.',
        mobile: 'Screenshot of Berceon Desk on mobile: the “Today” view. Fictitious data.',
      },
      problem: {
        title: 'Work is spread across too many places.',
        body: [
          'Tasks in one application, appointments in another, notes in a third and the quarter’s goals in a document nobody opens. Every morning begins with piecing the day together by hand.',
          'AI assistants can help, but only if they know that context and if someone keeps the final say over what they do.',
        ],
      },
      features: [
        ['Natural-language capture', 'A single sentence is enough to create a task, a note, a reminder or an event, with its date and area.'],
        ['Three priorities a day', 'A deliberate limit: no more than three priorities a day, visible in the “Today” view.'],
        ['A day in blocks', 'The day is organised into working blocks, and each task is assigned to the block where it fits.'],
        ['Goals with steps and deliverables', 'Up to three goals per quarter, each with its key results, dated steps and the documents it produces.'],
        ['Connected calendars', 'External calendars are read so that commitments and tasks appear in a single agenda.'],
        ['Connected assistants', 'Compatible AI assistants can consult the calendar and propose tasks, notes or plans through a standard connector (MCP). What they propose is approved with one tap.'],
        ['Installable app and notifications', 'It works as an installable web app on mobile, with passkey sign-in and notifications.'],
      ],
      audience: {
        title: 'For people who organise their own work.',
        body: 'Desk is designed for professionals juggling several areas at once — work, projects, personal life — who want a single place to decide what matters today. At present it has one user: its creator.',
      },
      roadmap: [
        ['Now', 'An application in daily use by one person. New identity as Berceon Desk.'],
        ['Next', 'A public demonstration environment with fictitious data, to try the application without an account.'],
        ['Later', 'Set-up for other users. No date: it will depend on what use reveals.'],
      ],
      related: [
        ['Docs', 'Desk’s PDF deliverables and document reading are the origin of Berceon Docs.'],
        ['Flow', 'Scheduled tasks and assignments to assistants are the basis of the future automation line.'],
        ['Insights', 'Activity summaries and metrics point towards the analytics line.'],
      ],
      ctaBlock: { kicker: 'Berceon Desk', title: 'Would you like to know how it works?', lead: 'Desk is not open to the public, but I can show you how it is built and what I have learnt from using it.', primary: 'Get in touch' },
    },
    core: {
      title: 'Berceon Core',
      description: 'Berceon Core is a modular platform for financial control, automation and intelligence. Today it is an architecture in design, with no product available.',
      status: 'future',
      letter: 'C',
      h1: 'Financial control, automation and intelligence on a modular platform.',
      lead: 'Core will bring banks, reconciliation, receivables, payments and cash forecasting together in modules that share a single data model. Today it is an architecture in design.',
      cta: ['Talk about Core', 'contact'],
      facts: [
        ['status', 'Future line, at the design stage'],
        ['audience', 'Finance and operations teams'],
        ['availability', 'No product or demonstration available'],
        ['origin', 'New, independent design, with synthetic data'],
      ],
      caption: 'Conceptual diagram of the planned architecture. It does not represent an available product, nor is it a screenshot.',
      problem: {
        title: 'Financial operations live between banks, spreadsheets and systems that do not talk to each other.',
        body: [
          'Knowing how much is in each account, which receipts have arrived, which invoices remain outstanding and how much cash there will be in a month’s time means cross-checking statements, listings and emails by hand.',
          'That work is repetitive and error-prone, and yet it drives important decisions. Automating it takes more than speed: it takes knowing why the system did each thing.',
        ],
      },
      modulesLead: 'Thirteen modules on a common data core. They are designed to work separately and will be built one at a time, starting with reconciliation.',
      modules: [
        ['Overview', 'Overall position: balances, outstanding items and alerts in a single view.'],
        ['Banking', 'Accounts and transactions from every bank, normalised.'],
        ['Reconciliation', 'Matching of transactions and invoices using explainable rules.'],
        ['Receivables', 'Tracking of what is due to be collected and what is overdue.'],
        ['Payments', 'Scheduling and preparation of supplier payments.'],
        ['Cash flow', 'Cash forecasting based on actual data and scenarios.'],
        ['Invoicing', 'Invoices issued and received as the source for the other modules.'],
        ['Risk', 'Exposure and concentration by customer and by debtor.'],
        ['Entities', 'Several companies and their relationships in one environment.'],
        ['Reporting', 'Periodic reports and exports.'],
        ['Open Banking', 'Connection to banks through regulated providers.'],
        ['Accounting integrations', 'Data exchange with accounting software and ERP systems.'],
        ['AI Assistant', 'Natural-language queries on the data, with references to their source.'],
      ],
      principles: [
        ['Explainable', 'Each match or proposal states the rule and the data that justify it.'],
        ['Supervised', 'The system proposes; sensitive decisions are confirmed by a person and recorded.'],
        ['Modular', 'Each module can be adopted separately. None requires the rest to be implemented.'],
        ['Independent', 'Original design and code, created from scratch for Berceon, with synthetic data and simulated bank connectors during development.'],
      ],
      audience: {
        title: 'For finance and operations teams.',
        body: 'Core is being designed with treasury, administration and operations managers in mind, at companies that work with several banks and a significant volume of receipts and payments. It has not yet been validated with users.',
      },
      roadmap: [
        ['Now', 'Architecture and data model in design. There is no published code and no product.'],
        ['Next', 'A public architecture document and a prototype of the reconciliation module with synthetic data.'],
        ['Later', 'The remaining modules, one at a time. No committed dates.'],
      ],
      related: [
        ['Docs', 'Reading invoices and supporting documents will feed the invoicing and reconciliation modules.'],
        ['Insights', 'Core’s analytics will share principles and components with the data line.'],
        ['Journal', 'Design decisions will be explained in articles, starting with bank reconciliation.'],
      ],
      ctaBlock: { kicker: 'Berceon Core', title: 'Do you work in finance or operations?', lead: 'Core is in design, and I would like to test it against the experience of people who deal with these processes every day. If you would like to share your view, write to me.', primary: 'Get in touch' },
    },
    docs: {
      title: 'Berceon Docs',
      description: 'Berceon Docs is Berceon’s document intelligence line: document reading, data extraction with human review and document generation.',
      status: 'prototype',
      letter: 'D',
      h1: 'Documents that are read, checked and understood.',
      lead: 'Docs groups Berceon’s document intelligence components: reading photographs and PDFs, extracting their data while flagging what a person should review, and generating documents ready to share.',
      cta: ['Ask about Docs', 'contact'],
      facts: [
        ['status', 'Prototype: components in use within Desk'],
        ['audience', 'Anyone who works with invoices, supporting documents and reports'],
        ['availability', 'Not yet a standalone product'],
        ['origin', 'Built in-house, tested with fictitious documents'],
      ],
      caption: 'Outline of how it works, using a fictitious document. It is not a screenshot of an available product.',
      problem: {
        title: 'Important data still arrives inside documents.',
        body: [
          'Invoices, receipts, contracts, reports: the information that drives a process usually sits in a PDF or a photograph, and someone has to copy it out by hand.',
          'Automated reading saves that work, but it makes mistakes. What is needed is a tool that says what it has read with confidence and what ought to be checked.',
        ],
      },
      features: [
        ['Reading photographs and documents', 'Interpretation of images and PDFs to obtain their content as text and data. In use today in Berceon’s personal assistant.'],
        ['Document generation', 'The results of a piece of work — a report, a comparison, a plan — are saved as deliverables and exported to PDF. In use today within Desk.'],
        ['Extraction with review', 'Each extracted field will show whether it was read with confidence or needs someone to check it. In design.'],
      ],
      audience: {
        title: 'For people who work with documents every day.',
        body: 'Administration, finance and operations: any process that begins with a document that has to be read, checked and transferred to another system.',
      },
      roadmap: [
        ['Now', 'Separate pieces that work within Desk and the personal assistant.'],
        ['Next', 'A test bench with fictitious documents to measure reading accuracy and errors.'],
        ['Later', 'A standalone product and a connection to Berceon Core. No date.'],
      ],
      related: [
        ['Desk', 'Docs grew out of Desk’s document features and will continue to integrate with it.'],
        ['Core', 'Reading invoices and supporting documents will be the input to the financial modules.'],
        ['Labs', 'Accuracy measurements will follow the Labs protocol and be published in the Journal.'],
      ],
      ctaBlock: { kicker: 'Berceon Docs', title: 'Is your process full of documents?', lead: 'Tell me what it looks like. It helps me decide what Docs should solve first.', primary: 'Get in touch' },
    },
  },

  /* ---------- Journal ---------- */
  journal: {
    title: 'Berceon Journal',
    description: 'Articles, analysis and ideas on business, finance and operations, fintech, artificial intelligence, automation and productivity.',
    kicker: 'Berceon Journal',
    h1: 'Ideas on business, finance and technology.',
    lead: 'In-depth articles and analysis notes. Written with care, reviewed by a person and with sources that can be checked.',
    all: 'All',
    featured: 'Featured',
    latest: 'Latest articles',
    searchLabel: 'Search the Journal',
    searchPlaceholder: 'Search articles',
    found: '{n} results',
    none: 'No articles match your search.',
    minutes: 'min read',
    by: 'By',
    sources: 'Sources',
    accessed: 'accessed',
    related: 'Further reading',
    tagsLabel: 'Tags',
    tagTitle: 'Tag',
    categoryTitle: 'Category',
    back: 'Back to the Journal',
    draft: 'Draft',
    draftNotice: 'This text has not been published: it is awaiting review and approval by its author and is visible only in the internal preview.',
    empty: {
      title: 'The first articles are under review.',
      body: 'The Journal publishes only texts checked by their author, one at a time. These are the first topics in preparation; they will be published in Spanish first, and the English versions will appear here once they are ready.',
      note: 'No dates: they are published when they are right.',
      rss: 'Subscribe via RSS',
    },
    upcoming: [
      ['Technology at the service of business', 'negocio'],
      ['The future of bank reconciliation', 'finanzas-operaciones'],
      ['AI with human oversight', 'ia'],
      ['How to automate a process without losing control of it', 'automatizacion'],
      ['Personal productivity and intelligent workspaces', 'productividad'],
      ['Open Banking and the future of financial management', 'fintech'],
    ],
    categories: {
      negocio: 'Business',
      'finanzas-operaciones': 'Finance and operations',
      fintech: 'Fintech',
      ia: 'Artificial intelligence',
      automatizacion: 'Automation',
      productividad: 'Productivity',
      'producto-tecnologia': 'Product and technology',
      ideas: 'Ideas',
    },
    categoryBase: '/en/journal/category/',
    tagBase: '/en/journal/tag/',
    rules: {
      kicker: 'Editorial standards',
      title: 'How the Journal is written.',
      items: [
        ['Verifiable sources', 'Statements of fact cite documents that anyone can consult.'],
        ['Human review', 'Texts may be prepared with the help of AI, but nothing is published until its author has reviewed and approved it.'],
        ['No copied content', 'Articles from other publications are not reproduced, and unverified news is not published.'],
      ],
    },
  },

  /* ---------- Case studies ---------- */
  cases: {
    title: 'Case studies',
    description: 'Berceon’s case studies document a problem, the solution and its outcome, distinguishing what was measured from what was estimated.',
    kicker: 'Case studies',
    h1: 'Case studies, with the evidence in plain view.',
    lead: 'A case study is only useful if it can be believed. Berceon’s will always follow the same structure and state clearly what has been measured and what has not.',
    stateTitle: 'No case studies have been published yet.',
    state: 'The first will document Berceon Desk once there are enough measurements to report it rigorously. Until then, this page explains what they will look like.',
    structureKicker: 'The structure',
    structureTitle: 'Five sections, always the same.',
    structure: [
      ['Context', 'What the process is, who carries it out and with which tools.'],
      ['Problem', 'What costs time, where the errors appear and how this was known.'],
      ['Solution', 'What was built, what was ruled out and why.'],
      ['Outcome', 'What changed, with figures and their level of evidence.'],
      ['Limitations', 'What could not be verified and what remains to be done.'],
    ],
    evidenceKicker: 'The level of evidence',
    evidenceTitle: 'Every figure carries its label.',
    evidence: [
      ['Measured', 'There is a record that demonstrates it and a method another person could repeat.'],
      ['Estimated', 'It rests on partial data and on assumptions that are stated.'],
      ['Hypothesis', 'It is what is expected to happen. There is no data yet.'],
    ],
    cta: { kicker: 'Case studies', title: 'Would you like to see the first one when it is published?', lead: 'It will be announced in the Journal and on LinkedIn.', primary: 'Get in touch' },
  },

  /* ---------- About Berceon ---------- */
  about: {
    title: 'About Berceon',
    description: 'Berceon is an independent technology brand created by Antonio Rodríguez Berceruelo. What it is, what it is not and how it is built.',
    kicker: 'About Berceon',
    h1: 'Technology at the service of business.',
    lead: 'Berceon is an independent technology brand that develops tools for financial intelligence, productivity, data and automation. It starts small and grows one product at a time.',
    what: {
      kicker: 'What it is',
      title: 'A brand for building products with sound judgement.',
      body: [
        'Berceon stems from a simple conviction: technology is only worthwhile if it solves a problem somebody actually has. That is why each line of work starts from a specific process — organising a working day, reconciling a bank account, reading an invoice — and not from a technology in search of a use.',
        'The ecosystem is organised into seven lines: Desk, Core, Docs, Flow, Insights, Labs and Journal. Not all of them exist yet, and this website says so on every page.',
      ],
    },
    isnt: {
      kicker: 'What it is not',
      title: 'Calling things by their name.',
      items: [
        ['Not an incorporated company', 'Berceon is a personal project. There is no company, no customers, no employees and no revenue.'],
        ['It sells nothing', 'No product is on sale or open to the public. When one is, it will be stated here.'],
        ['It does not promise what does not exist', 'Products are described with one of three statuses — functional, prototype or future line — and without dates that cannot be met.'],
        ['It does not use third-party data', 'All demonstrations use fictitious data. The code is original.'],
      ],
    },
    how: {
      kicker: 'How it is built',
      title: 'With AI assistants, and with a person in charge.',
      body: [
        'Berceon is developed with the help of artificial intelligence assistants that write code, review and document. It is an effective way of working, and also a responsibility: every change is tested, reviewed and approved by a person before it is published.',
        'The same rule applies to the products. Automation prepares and proposes; the decisions that matter are taken by someone who is accountable for them.',
      ],
    },
    creator: {
      kicker: 'Profile',
      title: 'Antonio Rodríguez Berceruelo',
      role: 'Creator of Berceon',
      body: [
        'I work in financial operations and data. My day-to-day consists of understanding business processes, finding where time is lost and turning manual work into tools.',
        'Berceon is where I build those ideas on my own account, outside working hours and with my own resources: small products, carefully thought through and explained honestly.',
      ],
      facts: [
        ['Field', 'Financial operations, data and automation'],
        ['Tools', 'Python, SQL, spreadsheets, Power BI, AI-assisted development'],
        ['Site languages', 'Spanish and English; Portuguese planned'],
        ['Location', 'Spain'],
      ],
    },
    cta: { kicker: 'Contact', title: 'Shall we talk?', lead: 'Ideas, products or professional opportunities: write to me directly.', primary: 'Get in touch', secondary: ['LinkedIn', LINKEDIN] },
  },

  /* ---------- Contact ---------- */
  contact: {
    title: 'Contact',
    description: 'Contact the creator of Berceon via LinkedIn or by email. No forms, no cookies and no tracking.',
    kicker: 'Contact',
    h1: 'Let’s talk.',
    lead: 'If you would like to discuss an idea, a product or a professional opportunity, write to me. You will reach me, not a form.',
    items: [
      ['LinkedIn', 'Antonio Rodríguez Berceruelo', LINKEDIN],
      ['Email', EMAIL, `mailto:${EMAIL}?subject=Berceon`],
      ['GitHub', 'github.com/antonioberce', GITHUB],
    ],
    asideTitle: 'Before you write',
    aside: [
      ['What to expect', 'A personal reply, usually within a few days.'],
      ['What you will not find', 'Forms, newsletters or tracking. This website uses neither cookies nor analytics.'],
      ['About the products', 'None is on sale or open to the public. I can explain how they work and what stage they are at.'],
    ],
  },

  /* ---------- Legal ---------- */
  legalPage: {
    title: 'Legal notice',
    description: 'Ownership, terms of use and intellectual property of the berceon.es website.',
    kicker: 'Legal',
    h1: 'Legal notice',
    updated: 'Last updated: 16 December 2026',
    sections: [
      ['Site owner', [
        'The website berceon.es is a personal site owned by Antonio Rodríguez Berceruelo, a natural person resident in Spain.',
        `Contact: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
        '“Berceon” is the name of a personal project. It does not correspond to an incorporated or registered company.',
      ]],
      ['Nature of the site', [
        'This site is for information purposes. It offers no paid services, does not allow contracts or purchases to be made and has no access areas for the public.',
        'The products described state their actual status (functional, prototype or future line). The description of a future line does not constitute a commitment as to availability or timescales.',
      ]],
      ['Intellectual property', [
        'The texts, design, diagrams and code of this site are the work of its owner, unless otherwise stated. You may quote them provided you credit the source and link to the original page.',
        'The Inter typeface is distributed under the SIL Open Font License 1.1.',
        'Any third-party trade marks and names that may be mentioned belong to their respective owners and are cited for information purposes only.',
      ]],
      ['Liability', [
        'The content is provided for information purposes and every effort is made to keep it accurate and up to date; it does not constitute professional, financial or legal advice.',
        'Links to third-party sites are provided for reference. The owner is not responsible for their content or availability.',
      ]],
      ['Applicable law', [
        'This notice is governed by Spanish law.',
      ]],
    ],
  },
  privacyPage: {
    title: 'Privacy and cookies',
    description: 'berceon.es uses no cookies or analytics and collects no data through forms. Which technical data is processed and how to exercise your rights.',
    kicker: 'Legal',
    h1: 'Privacy and cookies',
    updated: 'Last updated: 16 December 2026',
    sections: [
      ['In brief', [
        'This site uses no cookies, includes no analytics or advertising tools, loads no third-party resources and has no forms. No profile of its visitors is built.',
      ]],
      ['Data controller', [
        `Antonio Rodríguez Berceruelo. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
      ]],
      ['Technical browsing data', [
        'The site is served by a hosting provider (Render) and its content delivery network. Like any web server, that provider may log technical data for each request — IP address, date and time, page requested and browser type — in order to provide the service and protect it against misuse.',
        'The site owner does not use those logs to identify visitors and does not combine them with other data.',
      ]],
      ['If you write to me', [
        'If you get in touch by email or via LinkedIn, your data (name, address and the content of your message) will be used solely to reply to you. The legal basis is your own request. It is not disclosed to third parties or used to send you commercial communications.',
        'Messages are kept for as long as is needed to deal with the conversation. You may ask for them to be deleted at any time.',
      ]],
      ['Your rights', [
        'You may exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to the contact address. If you consider that your request has not been dealt with properly, you may lodge a complaint with the Spanish Data Protection Agency (aepd.es).',
      ]],
      ['Cookies', [
        'This site sets no first-party or third-party cookies and does not use local storage to track your browsing. That is why you will not see a cookie banner.',
        'The typeface is served from this same domain; no requests are made to external font services.',
      ]],
    ],
  },

  /* ---------- Design system ---------- */
  system: {
    title: 'Design system',
    description: 'Visual reference for the Berceon design system: colour, typography, spacing and components.',
    kicker: 'Internal reference',
    h1: 'Design system',
    lead: 'Berceon’s identity on one page: colours, typography, spacing and components as used on this website and in the products.',
    sections: { color: 'Colour', type: 'Typography', space: 'Space and shape', brand: 'Brand and products', components: 'Components', states: 'Statuses' },
    colors: [
      ['Graphite', '#202A2F', 'Main text'], ['Petrol', '#0E343A', 'Dark backgrounds, buttons'], ['Mineral', '#157F83', 'Graphic accent'],
      ['Dark mineral', '#127275', 'Accent in text'], ['Water', '#BFE1DD', 'Accent on dark'], ['Ivory', '#F1E9DD', 'Alternate background'],
      ['Background', '#F7F5F0', 'General background'], ['White', '#FFFFFF', 'Surfaces'], ['Secondary grey', '#52666A', 'Secondary text'],
    ],
    typeNote: 'Inter variable, served from this domain. Headings in weight 620 with negative letter-spacing; body text in 400.',
    samples: [['Display', 'Technology for working better'], ['Heading 2', 'An ecosystem that grows'], ['Heading 3', 'Automate without losing control'], ['Lead', 'Tools designed to solve real business problems.'], ['Body', 'Each product starts from a real process that costs time or causes errors.'], ['Note', 'Illustrative representation with fictitious data.']],
    spaceNote: '4 px scale: 4, 8, 12, 16, 24, 32, 48, 64 and 96. Radii of 6, 10, 16 and 24 px. 12-column grid with a maximum width of 1216 px.',
    primary: 'Primary action', ghost: 'Secondary action', linkLabel: 'Link with arrow',
    fieldLabel: 'Search field', chipsLabel: 'Filters', tableLabel: 'Table',
    table: { head: ['Line', 'What it is', 'Status'], rows: [['Desk', 'Productivity', 'functional'], ['Docs', 'Documents', 'prototype'], ['Core', 'Finance', 'future']] },
  },

  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    kicker: 'Error 404',
    h1: 'This page does not exist.',
    lead: 'The link may be out of date, or the address may contain a mistake.',
    primary: 'Back to home',
    secondary: 'View products',
  },
};
