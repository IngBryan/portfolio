import type { Dictionary } from './es';

export const en: Dictionary = {
  htmlLang: 'en',
  documentTitle: 'Bryan Salamone | Software Engineer',
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    tech: 'Technologies',
    contact: 'Contact',
    mainNav: 'Main navigation',
    openMenu: 'Open navigation menu',
    switchLanguage: 'Cambiar a español',
  },
  hero: {
    sectionLabel: 'Home',
    badgeRole: 'Software Engineer',
    greeting: "Hi! I'm ",
    name: 'Bryan Salamone.',
    taglineLead: 'A Developer who',
    taglineMain: 'Keeps',
    taglineHighlight: 'Learning...',
    taglineSub: 'Because standing still means falling behind.',
    ctaProjects: 'View projects',
    ctaContact: 'Get in touch',
    photoAlt: 'Photo of Bryan Salamone',
  },
  about: {
    lead: "I'm a Computer Analyst.",
    introBeforeLink:
      'Final-year Computer Engineering student at UdelaR, currently working on my thesis project. I work as a Software Engineer at ',
    introAfterLink: ', building full-stack applications with Java, Next.js and AWS.',
    body: 'I like building end to end, from understanding the problem to shipping it to production and monitoring it. I enjoy optimizing systems: I redesigned critical data synchronization processes that ended up running 60% faster.',
  },
  experience: {
    eyebrow: '01 — Background',
    title: 'Work Experience',
    present: '2026 - Present',
    labels: {
      problem: 'Problem:',
      developmentTime: 'Development time:',
      solution: 'Solution:',
      challenges: 'Challenges faced:',
      result: 'Result:',
    },
    items: {
      hinweiss: {
        period: '2026 - Present',
        role: 'Software Engineer',
        description:
          "Full-stack development with Java and Next.js, deployed on AWS. I maintain and extend the company's data synchronization orchestrator, integrating it with external platforms (Brevo, Meta, WIS, iComm).",
        highlights: [
          {
            title: 'Email marketing campaign wizard using GrapesJS',
            problem:
              'Customer segments could already be built inside the platform, but launching the email campaign meant leaving the system and manually logging into the email marketing provider, repeating that step every single time.',
            developmentTime: '2 weeks',
            solution:
              "I built a wizard where each provider declares its own steps and fields through the Strategy design pattern. \nOn the frontend, a single generic form renders the screen from those fields, with no need to code a separate screen per provider. I added an intermediate layer between the frontend and the providers (BFF) that acts as a Facade: one entry point that dispatches by action and normalizes each provider's response into a single contract. \nOn the backend I combined the Strategy + Template Method design patterns to share the common logic across providers, and Factory to instantiate the right client based on the tenant.",
            challenges:
              'Using Claude, the first iteration was a working prototype but not a scalable one, with poorly separated responsibilities. I learned to evaluate each external tool more carefully before adopting it, and to prioritize designing the solution before writing code, avoiding future technical debt.',
            result:
              'Campaigns are now built and launched without leaving the platform. By decoupling each provider from the flow through Strategy and Factory, adding a new one just means declaring its strategy, without touching the wizard or the rest of the backend.',
          },
          {
            title: 'Connection Monitor Task',
            problem:
              'Connection failures to customer databases were only noticed once the customers themselves ran into them and complained.',
            developmentTime: '1 week',
            solution:
              'I developed a system that periodically checks the connections to the different databases and sends automatic Slack alerts with different severity levels.',
            challenges:
              'In a first version the alerts worked, but they showed more information than needed (exceptions and so on), creating noise in Slack and making them easy to ignore. In a second iteration I simplified the content: every alert now has a clear call to action.',
            result:
              'Outages can be detected and acted on before the customer notices any service interruption, with a strategy that avoids false positives.',
          },
        ],
      },
      mvdcomm: {
        period: '2025 - 2026',
        role: 'Junior Developer',
        description:
          'Full-stack development and maintenance of enterprise applications with Java EE. I migrated applications to newer versions, deploying them on Windows and Linux servers (Tomcat, JBoss, WildFly), and contributed to Electronic Invoicing development.',
        highlights: [],
      },
    },
  },
  projects: {
    eyebrow: '02 — Work',
    title: 'Projects',
    featured: 'Featured Project',
    viewDemo: 'View demo',
    viewCode: 'GitHub',
    techsLabel: 'Project technologies',
    expand: 'Expand',
    expandImage: 'Expand image',
    close: 'Close',
    enlargedView: 'Enlarged image view',
    enlargedAlt: 'Enlarged project image',
    slideAlt: 'Project screenshot, slide',
    videoFallback: 'Your browser does not support video playback.',
    items: {
      Portfolio: {
        title: 'My Portfolio',
        body: `This portfolio was built with React, TypeScript, CSS, HTML and Bootstrap.
Each section has a specific goal: introducing myself, showing my projects, listing my skills and offering an easy way to get in touch.`,
      },
      Antel: {
        title: 'Antel Challenge',
        body: `Project built for the Antel Tech Challenge 2025 - Accesa Challenge.

We automated an SLA report using Python and Google Cloud (Vertex AI and Buckets), and deployed the app to the cloud with Gunicorn.`,
      },
    },
  },
  tech: {
    eyebrow: '03 — Stack',
    title: 'Technologies',
    categories: {
      frontend: 'Front-End',
      backend: 'Back-End',
      databases: 'Databases',
      cloud: 'Cloud & DevOps',
      tools: 'Other Tools',
    },
  },
  contact: {
    eyebrow: '04 — Say hi',
    title: 'Contact',
    infoTitle: "Let's talk",
    locationLabel: 'Location',
    socialLabel: 'Social',
    form: {
      name: 'Name',
      namePlaceholder: 'Name / Company',
      email: 'Email',
      emailPlaceholder: 'Email',
      phone: 'Phone',
      phonePlaceholder: 'Phone (optional)',
      message: 'Message',
      messagePlaceholder: 'Message...',
      submit: 'Send',
      submitting: 'Sending...',
      success: 'Your message was sent successfully.',
      closeToast: 'Close notification',
    },
    errors: {
      name: 'Name is required',
      email: 'Invalid email',
      message: 'Please enter a message',
    },
  },
};
