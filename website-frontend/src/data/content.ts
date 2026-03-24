import { Service, TeamMember } from '@/types';

export const services: Service[] = [
  {
    id: 'software-development',
    title: 'Custom Software Development',
    description: 'Software built specifically for how your business works — not adapted from something generic, not stretched to fit. Built from scratch, around your team, your data, and your goals.',
    longDescription: 'Off-the-shelf software is built for everyone, which means it fits no one perfectly. We take the time to understand exactly how your business operates — the workflows, the bottlenecks, the things your team works around every day — and then we build software that handles them properly. Whether that is an internal operations platform, a customer-facing product, or an AI-powered tool that automates something that currently eats hours of your team\'s time, we engineer it cleanly, secure it properly, and hand it over with documentation your team can actually use.',
    icon: '💻',
    features: [
      'Enterprise & Internal Tools',
      'API Development & Integration',
      'Database Design & Optimization',
      'AI-Powered Features',
      'Security-First Architecture'
    ],
    benefits: [
      'Your team spends less time working around broken tools',
      'Systems that grow with your business without needing a rewrite',
      'Manual processes replaced with ones that run themselves',
      'Software people actually want to use'
    ],
    testimonial: {
      name: 'David Mukasa',
      role: 'Operations Director',
      company: 'Kampala Logistics Ltd',
      quote: 'Zooft built us a custom fleet management system that cut our delivery times by 35%. They took time to understand our operation before writing a single line of code — and it showed.'
    },
    faqs: [
      {
        question: 'How long does a custom software project take?',
        answer: 'Most projects run between 8 and 16 weeks from the first discovery session to launch, depending on complexity. We work in two-week sprints and show you working software at the end of each one — so you are never waiting months to see what you are getting.'
      },
      {
        question: 'Can you connect it to the tools we already use?',
        answer: 'Yes. Integrating with existing systems — ERPs, CRMs, payment gateways, third-party APIs — is a standard part of what we do. We build clean integration layers that talk to your existing tools without creating fragile dependencies.'
      },
      {
        question: 'What happens once the software is delivered?',
        answer: 'We offer ongoing support and maintenance packages, and we stay available for feature work as your business evolves. We also provide thorough handover documentation so your internal team can manage day-to-day without depending on us.'
      },
      {
        question: 'Do you build AI into custom software?',
        answer: 'Where it genuinely helps, yes. We integrate things like intelligent search, automated document processing, predictive reporting, and smart workflow triggers. We do not add AI for the sake of it — only where it removes real friction.'
      }
    ]
  },

  {
    id: 'web-development',
    title: 'Web Application Development',
    description: 'Fast, secure web applications — from e-commerce platforms and SaaS tools to real-time dashboards — built to perform well and hold up under real traffic.',
    longDescription: 'A web application is often the first thing your customers interact with, and the last thing you want is for it to be slow, hard to navigate, or unreliable under load. We build web applications using Next.js, React, and Node.js — choosing the right stack for each project rather than defaulting to what is familiar. Every application we build is optimized for speed, structured for search engines, accessible across devices, and tested properly before it goes anywhere near your users. We also set up the deployment infrastructure so your team can push updates without involving us for every release.',
    icon: '🌐',
    features: [
      'Responsive Web Applications',
      'Progressive Web Apps (PWA)',
      'E-Commerce Platforms',
      'Content Management Systems',
      'Real-Time Dashboards'
    ],
    benefits: [
      'Pages that load fast and rank in search results',
      'Works properly across every browser and device',
      'Users who complete what they came to do',
      'Content your team can update without a developer'
    ],
    testimonial: {
      name: 'Sarah Nalwanga',
      role: 'Founder',
      company: 'Wardrobe UG',
      quote: 'Concept to launch in 10 weeks. The site loads fast, it looks exactly how we wanted, and our customers keep telling us how easy it is to use. That last part is what matters most to us.'
    },
    faqs: [
      {
        question: 'What technologies do you build with?',
        answer: 'On the frontend we primarily use React, Next.js, TypeScript, and Tailwind CSS. On the backend it is Node.js or Python with PostgreSQL or MongoDB, depending on what the project needs. We choose based on what is right for the problem, not what we already know.'
      },
      {
        question: 'Will the site work well in search engines?',
        answer: 'Yes. We build with server-side rendering, proper semantic HTML, structured data markup, and performance as a baseline requirement. A fast, well-structured site is the foundation of good SEO — we do not treat it as an afterthought.'
      },
      {
        question: 'Can you build a Progressive Web App?',
        answer: 'Yes. PWAs give your users an app-like experience directly in the browser — offline access, push notifications, and the ability to install on their home screen without going through an app store. It is a good option for reaching users across East Africa where connectivity can be inconsistent.'
      },
      {
        question: 'Do you handle hosting and deployment?',
        answer: 'Yes. We deploy to Vercel, AWS, or your preferred infrastructure, and we set up CI/CD pipelines so your team can deploy updates confidently without needing our involvement for every change.'
      }
    ]
  },

  {
    id: 'data-analytics',
    title: 'Data Analytics & Insights',
    description: 'We turn the data your business already generates into dashboards, reports, and tools that help your team make faster, better-informed decisions.',
    longDescription: 'Most businesses are sitting on more data than they know what to do with — scattered across spreadsheets, databases, third-party tools, and systems that do not talk to each other. We bring it together, clean it up, and build the dashboards and reporting pipelines your team actually needs. Whether that means tracking real-time KPIs, automating monthly reports that currently take someone two days to compile, or building a predictive model that flags problems before they become expensive — we build tools that make your data useful, not just visible.',
    icon: '📊',
    features: [
      'Custom Analytics Dashboards',
      'Automated Reporting Pipelines',
      'Data Visualization',
      'Business Intelligence Tools',
      'AI-Driven Insights'
    ],
    benefits: [
      'Decisions made on numbers, not instinct',
      'A live view of what your business is doing right now',
      'Reports that generate themselves',
      'Visibility into where you stand against the market'
    ],
    testimonial: {
      name: 'James Ochieng',
      role: 'CEO',
      company: 'AgroTech East Africa',
      quote: 'Crop yields, weather patterns, and market prices — all in one place, updated in real time. We used to make planting decisions based on gut feeling. Now we have numbers behind every call.'
    },
    faqs: [
      {
        question: 'What kind of data can you work with?',
        answer: 'Pretty much anything — structured databases, messy spreadsheets, third-party APIs, IoT sensors, social media feeds. If your data exists somewhere, we can get to it, clean it, and make it useful. We can also help you set up proper data collection if you are not capturing things you should be.'
      },
      {
        question: 'Do you build real-time dashboards?',
        answer: 'Yes. We build interactive dashboards that update as your data changes, with filtering, drill-down views, and export options built in. Your team can answer their own questions without waiting for someone to run a report.'
      },
      {
        question: 'Can you build predictive models?',
        answer: 'Yes. We build models for demand forecasting, anomaly detection, customer churn prediction, and more — trained on your data so the outputs are specific to your business, not generic predictions that may not apply to East Africa at all.'
      },
      {
        question: 'What tools do you use for visualization?',
        answer: 'Custom React dashboards for anything client-facing or embedded in your product. D3.js for complex visual outputs. For internal reporting where flexibility matters more than customisation, we can integrate with Power BI or Metabase.'
      }
    ]
  },

  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    description: 'iOS and Android apps that are fast, reliable offline, and built to work in environments where connectivity is not always guaranteed.',
    longDescription: 'Building for mobile in East Africa means thinking about things that developers in other markets rarely have to consider — spotty connectivity, lower-end devices, data costs that make users careful about what they download. We build apps that handle all of this without making them feel limited. We use React Native for most cross-platform work because it genuinely delivers a near-native experience at a fraction of the cost of building twice. Where a specific feature genuinely requires native development, we do that too. Every app we ship goes through proper security review, performance testing on real devices, and a clean App Store submission process.',
    icon: '📱',
    features: [
      'iOS & Android Development',
      'Cross-Platform (React Native)',
      'Offline-First Architecture',
      'Push Notifications & Analytics',
      'App Store Optimization'
    ],
    benefits: [
      'Your product in your customers\' pockets, on whatever device they use',
      'An app that keeps working when the internet does not',
      'One codebase, two platforms, without cutting corners',
      'A build that does not drain data or battery'
    ],
    testimonial: {
      name: 'Grace Achieng',
      role: 'Product Manager',
      company: 'PayGo Mobile',
      quote: 'Both platforms, on time, with offline support that actually works. For our users outside Kampala, that was not optional — it was the whole product. Zooft understood that immediately.'
    },
    faqs: [
      {
        question: 'Native or cross-platform — which should I choose?',
        answer: 'For most apps, React Native gets you 90%+ of the native experience at a fraction of the cost because you are maintaining one codebase instead of two. We only recommend going fully native when the performance requirements are extreme — think real-time AR, heavy graphics, or very complex hardware integration.'
      },
      {
        question: 'How do you handle App Store submission?',
        answer: 'We manage everything — store assets, screenshots, descriptions, privacy labels, and compliance. We also do App Store Optimisation so your listing is findable, not just technically correct.'
      },
      {
        question: 'Can it work without internet?',
        answer: 'Yes, and for most of our clients in East Africa this is a baseline requirement, not a nice-to-have. We build offline-first architectures that store data locally and sync intelligently when connectivity comes back.'
      },
      {
        question: 'How do you secure it?',
        answer: 'Certificate pinning, encrypted local storage, secure authentication with proper token handling, and we follow the OWASP Mobile Security Testing Guide on every build. We also conduct a security review before every release.'
      }
    ]
  },

  {
    id: 'it-consultancy',
    title: 'IT Consultancy',
    description: 'Honest technology advice from engineers who have built systems, not consultants who have only reviewed them. We help you make the right calls before they get expensive.',
    longDescription: 'Technology decisions made without the right expertise tend to compound. A wrong architecture choice at the start of a project can mean three years of fighting a codebase that was never right for the problem. A security gap that was never properly reviewed can sit there quietly until it is not quiet anymore. We offer consultancy from engineers who have actually built the kinds of systems we are reviewing — so the recommendations are grounded, specific, and honest about what is critical versus what is just nice to have. Whether you need a one-time architecture review, a security audit, help choosing the right tools for a new initiative, or a practical roadmap for how your business starts using AI properly, we work through it with you.',
    icon: '💬',
    features: [
      'Technology Strategy Planning',
      'Security Audits & Reviews',
      'System Architecture Design',
      'AI Adoption Roadmaps',
      'Digital Transformation Planning'
    ],
    benefits: [
      'Technology decisions you can defend with numbers, not gut feeling',
      'Budget spent on things that actually move your business forward',
      'Security risks found before someone else finds them for you',
      'A clear picture of where you are going and how to get there'
    ],
    testimonial: {
      name: 'Robert Kigongo',
      role: 'CTO',
      company: 'Nile Financial Services',
      quote: 'The security audit found things we had missed for years. Not theoretical risks — actual gaps. The AI roadmap was equally direct: here is where it helps you, here is where it does not. That honesty was exactly what we needed.'
    },
    faqs: [
      {
        question: 'What does a technology audit actually involve?',
        answer: 'We look at your current systems, codebase quality, infrastructure setup, and security posture. You get a written report with specific findings, a risk assessment for each one, and a prioritised list of what to fix first. No vague recommendations — everything is actionable.'
      },
      {
        question: 'Can you help us bring AI into our business?',
        answer: 'Yes. We start by being honest about where AI will actually help versus where it is just a distraction. Then we build a practical roadmap — specific use cases, realistic timelines, and clear ownership — and help you implement the ones that are worth doing.'
      },
      {
        question: 'How do you charge for consultancy?',
        answer: 'It depends on what you need. A one-time audit is a fixed scope and a fixed price. Ongoing advisory work is available as a monthly retainer. For embedded engagements where one of our engineers works within your team, we agree a day rate upfront.'
      },
      {
        question: 'Do you work with teams that are not technical?',
        answer: 'Yes, and this is actually where we add the most value. We translate what your systems are doing and what needs to change into language that helps you make business decisions, not just technical ones. You do not need to understand the code to understand our recommendations.'
      }
    ]
  },

  {
    id: 'dev-training',
    title: 'Software Development Training',
    description: 'Practical training for people who want to build software for a living — taught by engineers who do it every day, focused on skills that get people hired.',
    longDescription: 'There is enough theory in most computer science classrooms. What is missing is practice: real projects, real feedback, real-world tools, and an environment where you are expected to figure things out and ask the right questions. Our training programs are built around exactly that. Students work on actual software projects from the first week — not exercises, not tutorials, but things they can show in a portfolio. They learn secure coding from the start because that is how it should be taught, and they work with the AI development tools that are now standard in every serious engineering team. We are building the next generation of software developers in Uganda and East Africa. That mission shapes everything about how we run these programs.',
    icon: '🎓',
    features: [
      'Beginner to Advanced Tracks',
      'Full-Stack Development',
      'Secure Coding Practices',
      'AI-Powered Development Tools',
      'Project-Based Learning'
    ],
    benefits: [
      'Skills you can demonstrate in an interview, not just describe',
      'Comfort with the tools employers actually use',
      'Direct mentorship from working engineers',
      'A portfolio of real projects before you graduate'
    ],
    testimonial: {
      name: 'Patricia Namubiru',
      role: 'Junior Developer',
      company: 'Graduate — Zooft Training Program',
      quote: 'Zero experience to my first developer job in six months. The project-based approach is the difference — you cannot fake your way through building something that has to actually work.'
    },
    faqs: [
      {
        question: 'Do I need to know how to code already?',
        answer: 'No. Our beginner track starts from scratch — HTML, CSS, JavaScript — and builds progressively. If you already have some experience and want to level up to full-stack or learn specific technologies, we have tracks for that too.'
      },
      {
        question: 'How long does the program run?',
        answer: 'The core full-stack program runs 12 to 16 weeks. We also run shorter workshops on specific topics — React, Python, AI development tools — for people who want to fill a specific gap rather than start from the beginning.'
      },
      {
        question: 'Will I build actual projects?',
        answer: 'Yes, from week one. By the time you finish, you will have multiple working applications you built yourself. These are portfolio pieces you can show to employers — not screenshots of completed tutorials.'
      },
      {
        question: 'Do you help with jobs after the program?',
        answer: 'Yes. We connect graduates with companies we know are hiring, review CVs and portfolios, and run mock interview sessions. A number of our graduates have gone on to work remotely for companies outside Uganda, which is something we actively prepare people for.'
      }
    ]
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 'ceo',
    name: 'NAHURIRA CLINTONIE',
    position: 'CEO & Founder',
    bio: 'Visionary leader with over 10 years of experience in technology and business development.',
    imageUrl: '/images/team/clintonie.jpg',
    socialLinks: {
      linkedin: '#',
      email: 'clintonie@zoofttechnologies.com'
    }
  },
  {
    id: 'cto',
    name: 'OLUKA GIBSON',
    position: 'CTO & Founder',
    bio: 'Technology expert specializing in software architecture and innovative solutions.',
    imageUrl: '/images/team/gibson.jpg',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/fred-sseginda-4822b6236/',
      email: 'gibson@zoofttechnologies.com'
    }
  },
  {
    id: 'HR',
    name: 'FRED SSEGINDA',
    position: 'HR & Founder',
    bio: 'Full-stack developer with expertise in modern web technologies and cloud solutions.',
    imageUrl: '/images/team/Fred.jpg',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/fred-sseginda-4822b6236/',
      email: 'fred@zoofttechnologies.com'
    }
  },
  {
    id: 'ACC',
    name: 'JOVIC MUWANGUZI BIRAALO',
    position: 'ACCOUNTANT & Founder',
    bio: 'Full-stack developer with expertise in modern web technologies and cloud solutions.',
    imageUrl: '/images/team/Fred.jpg',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/fred-sseginda-4822b6236/',
      email: 'jovic@zoofttechnologies.com'
    }
  },{
    id: 'MARKETER',
    name: 'HENRY AHABWE',
    position: 'MARKETER & Founder',
    bio: 'Full-stack developer with expertise in modern web technologies and cloud solutions.',
    imageUrl: '/images/team/Fred.jpg',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/fred-sseginda-4822b6236/',
      email: 'henry@zoofttechnologies.com'
    }
  }
];

export const companyInfo = {
  name: 'Zooft Technologies',
  tagline: 'The better way to do it.',
  description: 'We are a Kampala-based software company building secure, AI-powered digital products — custom web and mobile apps, data analytics platforms, IT consultancy, and developer training — that help businesses across Uganda, East Africa, and the world move faster and operate smarter.',
  founded: '2025',
  location: 'Nakawa, Kampala, Uganda',
  mission: 'To build software that actually works for the businesses using it — starting in Uganda, growing across East Africa, and competing with the best anywhere in the world. We write clean, secure code around real workflows, not around what looks good on a slide.',
  vision: 'A future where the most ambitious businesses in Africa turn to a company built right here in Kampala — where technology made on this continent solves problems on this continent first, then takes on the rest of the world. We are building that company.',
  values: [
    {
      title: 'Innovation',
      description: 'We stay close to what is happening in technology so our clients do not have to. When a better tool exists, we learn it, test it, and bring it to the table.'
    },
    {
      title: 'Integrity',
      description: 'We say what we mean, deliver what we promise, and tell you early when something is not going to plan. Trust is built slowly and lost quickly — we take that seriously.'
    },
    {
      title: 'Customer Focus',
      description: 'We take time to understand how your business actually runs before writing a single line of code. The best software comes from understanding the problem, not rushing to the solution.'
    },
    {
      title: 'Excellence',
      description: 'Clean code, secure systems, and interfaces that work properly across every device. We hold the same standard whether the client is a startup or an established institution.'
    },
    {
      title: 'Collaboration',
      description: 'You know your business better than we ever will. We bring the technical depth — you bring the domain knowledge — and together we build something neither of us could have built alone.'
    },
  ],
  contact: {
    email: 'contact@zoofttechnologies.com',
    phone: '+256773252651',
    phone2: '+256709105749',
    whatsapp: '+256773252651',
    address: 'Nakawa, Kampala, Uganda',
    website: 'www.zoofttechnologies.com'
  },
  social: {
    twitter: 'https://x.com/Zoofttech',
    instagram: 'https://www.instagram.com/zoofttech/',
    tiktok: 'https://www.tiktok.com/@zooft.technologie',
    youtube: 'https://www.youtube.com/@ZooftTechnologies',
    linkedin: 'https://linkedin.com/company/zooft-technologies-limited',
    facebook: 'https://facebook.com/zoofttechnologies'
  }
};
