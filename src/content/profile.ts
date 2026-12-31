export const profile = {
  name: 'Mariyam Asjana',
  roles: ['UI/UX Designer', 'Frontend Developer'],
  location: 'Bangalore, India',
  headline: 'What I draw in Figma, I build in React.',
  intro:
    'I design and develop web and mobile products in Bangalore. So far that has meant a matrimony service, an education platform and the student app that goes with it.',
  email: 'mariyam.6d@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mariyamasjana',
  /** Add a GitHub URL here and the link appears in the hero and the contact section. */
  github: null as string | null,
  /** Public copy of the resume. The phone number and CGPA are removed from it. */
  resume: '/Mariyam-Asjana-Resume.pdf',
}

export const seo = {
  title: 'Mariyam Asjana, UI/UX Designer & Frontend Developer',
  description:
    'Portfolio of Mariyam Asjana, a UI/UX designer and frontend developer in Bangalore. Web and mobile products designed in Figma and built with React and React Native.',
}

export const about = {
  statement: 'I learned to code first. Design came later, and now I do both in the same job.',
  paragraphs: [
    'My degree is in computer science and engineering, and my first internship was full-stack web development. I took a UI/UX course in 2024. At Spurrin Innovation I plan user flows and screens in Figma, then develop interfaces in React.js and React Native.',
    'Working on both sides means I can follow a layout from the Figma frame to the phone it runs on. I also test what I build, track down UI issues and fix the parts that are awkward to use.',
  ],
  steps: [
    { name: 'Flow', detail: 'User flows in Figma, worked out from the product requirements.' },
    { name: 'Screen', detail: 'Screens, layouts and components for web and mobile.' },
    { name: 'Component', detail: 'Reusable React.js and React Native components, connected to REST APIs.' },
    { name: 'Release', detail: 'Testing, UI fixes, and support for the production release.' },
  ],
}

export const nav = [
  { label: 'Home', id: 'home' },
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]
