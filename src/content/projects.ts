import type { DraftProject, PlaygroundItem, Project } from './types'

const EMPLOYER = 'Spurrin Innovation'

/**
 * Every statement here comes from Mariyam's resume.
 * Add a fact only when it is confirmed. The visuals are original illustrations, see src/visuals.
 */
export const projects: Project[] = [
  {
    slug: 'knanayaweddings',
    name: 'KnanayaWeddings',
    nameLines: ['Knanaya', 'Weddings'],
    tone: 'pink',
    platform: 'web-and-mobile',
    published: true,
    summary:
      'A matrimony website and mobile app. I designed the screens and flows in Figma, then worked across the frontend, the backend and the Android release.',
    metaDescription:
      'KnanayaWeddings case study: UI/UX design and full-stack development of a matrimony website and mobile application, by Mariyam Asjana.',
    employer: EMPLOYER,
    role: 'UI/UX design and full-stack development',
    status: 'Live on the web and Google Play',
    platformLabel: 'Website and mobile app',
    stack: ['Figma', 'React.js', 'React Native', 'Node.js', 'PostgreSQL', 'MySQL'],
    matrix: {
      design: { did: 'Designed', detail: 'Web and mobile screens, layouts, components and user flows in Figma' },
      frontend: { did: 'Developed', detail: 'The website in React.js and the mobile app in React Native' },
      backend: {
        did: 'Contributed',
        detail: 'To Node.js REST APIs and services, with PostgreSQL, MySQL, payments and messaging',
      },
    },
    blocks: [
      {
        type: 'text',
        heading: 'One service, two platforms',
        paragraphs: [
          'KnanayaWeddings is a matrimony service, delivered as a service project for the client. Members create a profile, look for matches and get in touch with each other. Those tasks had to work in a browser and on a phone, so I designed for both.',
        ],
      },
      {
        type: 'contributions',
        heading: 'My part, from Figma to release',
        groups: [
          {
            area: 'Design',
            items: [
              'Web and mobile UI/UX in Figma',
              'Screens, layouts and components',
              'User flows for both platforms',
            ],
          },
          {
            area: 'Frontend',
            items: ['Responsive website in React.js', 'Mobile application in React Native'],
          },
          {
            area: 'Backend',
            items: [
              'Services and REST APIs in Node.js',
              'Database-driven features with PostgreSQL and MySQL',
              'Payment, email, SMS and notification services',
            ],
          },
          {
            area: 'Release',
            items: ['Application testing', 'Deployment support', 'Android production release support'],
          },
        ],
      },
      {
        type: 'features',
        heading: 'What members can do',
        intro: 'Features I worked on across the application.',
        items: [
          'Browse profiles',
          'Search and match',
          'Send interests',
          'Request photos',
          'Chat',
          'Choose a package',
        ],
      },
      {
        type: 'layers',
        heading: 'How the pieces connect',
        intro: 'The clients, services and databases I worked with.',
        layers: [
          { name: 'Clients', parts: ['React.js website', 'React Native app'] },
          {
            name: 'Node.js REST APIs',
            parts: ['Authentication', 'Profiles', 'Search', 'Matching', 'User interactions'],
          },
          { name: 'Data', parts: ['PostgreSQL', 'MySQL'] },
          { name: 'Connected services', parts: ['Payments', 'Email', 'SMS', 'Notifications'] },
        ],
      },
    ],
    links: [
      { label: 'Visit the website', href: 'https://www.knanayaweddings.com' },
      { label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.spurrin.knanaya' },
    ],
  },
  {
    slug: 'experhub',
    name: 'ExperHub',
    nameLines: ['ExperHub'],
    tone: 'claret',
    platform: 'web',
    published: true,
    summary:
      'An education technology platform. I developed responsive dashboards and reusable components in React.js, and connected them to the backend.',
    metaDescription:
      'ExperHub case study: dashboard interfaces, reusable components and API integration for an education technology platform, by Mariyam Asjana.',
    employer: EMPLOYER,
    role: 'Frontend development and UI implementation',
    platformLabel: 'Web platform',
    stack: ['React.js', 'API integration'],
    matrix: {
      design: { did: 'Implemented', detail: 'The interface, working from product requirements' },
      frontend: { did: 'Developed', detail: 'Responsive dashboards and reusable components in React.js' },
      backend: { did: 'Integrated', detail: 'The frontend with backend services and APIs' },
    },
    blocks: [
      {
        type: 'text',
        heading: 'Dashboards for an education platform',
        paragraphs: [
          'ExperHub is an education technology platform. I contributed to its development and UI implementation as part of a team.',
          'My work is on the frontend: turning product requirements into dashboards that hold up at different screen sizes, and connecting them to backend data.',
        ],
      },
      {
        type: 'contributions',
        heading: 'What I built',
        groups: [
          {
            area: 'Dashboards',
            items: ['Responsive dashboard interfaces in React.js', 'User-focused frontend features'],
          },
          {
            area: 'Components',
            items: ['Reusable UI components', 'Workflows built from product requirements'],
          },
          {
            area: 'Integration',
            items: ['Interfaces connected to backend services', 'Data-driven features over APIs'],
          },
        ],
      },
      {
        type: 'statement',
        text: 'I also work on the ExperHub Student App, and I keep the web platform and the app consistent with each other.',
      },
    ],
    links: [],
  },
  {
    slug: 'experhub-student-app',
    name: 'ExperHub Student App',
    nameLines: ['ExperHub', 'Student', 'App'],
    tone: 'blush',
    platform: 'mobile',
    published: true,
    summary: 'I designed this app in Figma and developed its screens in React Native.',
    metaDescription:
      'ExperHub Student App case study: mobile UI/UX design in Figma and React Native development, by Mariyam Asjana.',
    employer: EMPLOYER,
    role: 'Mobile UI/UX design and React Native development',
    status: 'Live on Google Play',
    platformLabel: 'Mobile app',
    stack: ['Figma', 'React Native', 'REST APIs'],
    matrix: {
      design: { did: 'Designed', detail: 'The app UI/UX and user flows in Figma' },
      frontend: { did: 'Developed', detail: 'Student-facing screens in React Native' },
      backend: { did: 'Integrated', detail: 'Mobile screens with backend services and APIs' },
    },
    blocks: [
      {
        type: 'text',
        heading: 'ExperHub, for students, on a phone',
        paragraphs: [
          'The Student App is the mobile side of ExperHub. It has its own screens and flows, and I keep it consistent with the web platform. In the design I concentrated on usability and navigation.',
        ],
      },
      {
        type: 'contributions',
        heading: 'Designed first, then built',
        groups: [
          {
            area: 'Designed',
            items: [
              'Mobile UI/UX in Figma',
              'User flows and navigation',
              'Patterns shared with the web platform',
            ],
          },
          {
            area: 'Developed',
            items: [
              'Student-facing screens in React Native',
              'Responsive layouts and reusable components',
              'Workflows connected to backend services and APIs',
            ],
          },
        ],
      },
    ],
    links: [],
  },
]

/** What each case study still needs. Listed on the page while running locally, never in production. */
export const missingDetails: Record<string, string[]> = {
  knanayaweddings: [
    'Two or three design decisions and the reason behind each',
    'One technical challenge and how you solved it',
    'Confirmation of which parts colleagues handled',
  ],
  experhub: [
    'Which dashboards or modules you worked on, and who uses them',
    'One interface problem you solved',
    'Whether the platform has a public page that may be linked',
    'Current project status',
  ],
  'experhub-student-app': [
    'The main tasks a student completes in the app',
    'One navigation or layout decision and why you made it',
  ],
}

/**
 * Not shown anywhere on the site. To publish one, confirm the details,
 * move it into `projects` above and set `published: true`.
 */
export const draftProjects: DraftProject[] = [
  {
    slug: 'ai-assessment',
    name: 'AI Assessment',
    focus: 'Technical architecture, assessment workflows and frontend integration',
    needs: ['What the product does', 'Your contributions', 'Tech stack', 'Status', 'Approved visuals'],
  },
  {
    slug: 'spurrin-hostel',
    name: 'Spurrin Hostel',
    focus: 'Dashboard redesign and usability',
    needs: ['What changed in the redesign and why', 'Your contributions', 'Approved before and after screens'],
  },
  {
    slug: 'spurrin-website',
    name: 'Spurrin Website',
    focus: 'Responsive website design and frontend development',
    needs: ['Your contributions', 'Tech stack', 'Public link', 'Approved screenshots'],
  },
  {
    slug: 'experhub-faculty-app',
    name: 'ExperHub Faculty App',
    focus: 'Mobile-first UI/UX design and user flows',
    needs: ['Development status', 'Your contributions', 'Approval to show unreleased work'],
  },
]

/**
 * Finished personal designs, shown under the experiments in the Design Playground.
 * Never company or client work.
 */
export const playground: PlaygroundItem[] = []

export const publishedProjects = projects.filter((project) => project.published)

export const findProject = (slug: string | undefined) =>
  publishedProjects.find((project) => project.slug === slug)
