"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, ArrowUpRight,
  Megaphone, Palette, BarChart3, Code, Figma,
  Briefcase, Shield, GraduationCap, Check,
  Globe, Clock, Heart, Sprout, Rocket, Award,
  Handshake, Star, BookOpen, type LucideIcon,
} from "lucide-react";
import { fadeUp } from "@/lib/animations";

// ─── Types & data ─────────────────────────────────────────────────────────────
export interface Role {
  slug: string;
  icon: LucideIcon;
  title: string;
  metaDescription: string;
  description: string;
  hiring: boolean;
  openRoles: number;
  responsibilities: string[];
  skills: string[];
  niceToHave: string[];
  isInternship?: boolean;
  internshipTracks?: string[];
  applyNote: string;
}

const roleIcons: Record<string, LucideIcon> = {
  "digital-marketing-and-sales": Megaphone,
  "graphics-design": Palette,
  "data-science-and-analytics": BarChart3,
  "software-engineering": Code,
  "ui-ux-design": Figma,
  "project-management": Briefcase,
  "quality-assurance": Shield,
  "internships-and-training": GraduationCap,
};

export const roles: Role[] = [
  {
    slug: "digital-marketing-and-sales", icon: Megaphone,
    title: "Digital Marketing & Sales",
    metaDescription: "Join Zooft Technologies as a Digital Marketer or Sales Representative. Remote-first role helping connect businesses with great software solutions in Uganda and East Africa.",
    description: "Our marketing and sales team is the bridge between Zooft and the businesses we serve. You will help craft our messaging, manage our online presence, generate leads, and build relationships with potential clients across Uganda and East Africa. This is a hands-on role where you will directly impact our growth.",
    hiring: true, openRoles: 2,
    responsibilities: [
      "Develop and execute digital marketing campaigns across social media, email, and search",
      "Create compelling content that communicates the value of our services",
      "Manage our social media accounts (LinkedIn, X, Instagram, TikTok, YouTube)",
      "Generate and qualify inbound leads through content marketing and outreach",
      "Conduct sales conversations with potential clients and understand their needs",
      "Track marketing metrics and report on campaign performance",
      "Collaborate with the design team on brand assets and campaign visuals",
    ],
    skills: [
      "Experience with social media marketing and content creation",
      "Strong written and verbal communication in English",
      "Familiarity with digital marketing tools (Google Analytics, social media schedulers, email platforms)",
      "Ability to communicate technical services in clear, business-friendly language",
      "Self-motivated and comfortable working independently in a remote setting",
    ],
    niceToHave: [
      "Experience marketing B2B technology services",
      "Knowledge of SEO and content marketing strategies",
      "Familiarity with CRM tools",
      "Previous experience in the East African market",
    ],
    applyNote: "These roles are always available. If you are passionate about tech marketing and sales, reach out with your CV and a brief note about why you would be a great fit.",
  },
  {
    slug: "graphics-design", icon: Palette,
    title: "Graphics Design",
    metaDescription: "Explore Graphics Design roles at Zooft Technologies. Create brand assets, social media visuals, and marketing materials for a remote-first tech company in Uganda.",
    description: "As a graphic designer at Zooft, you would create visual content that represents our brand and supports our marketing and product teams. From social media graphics and presentation decks to pitch materials and brand guidelines — your work would shape how the world sees Zooft Technologies.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Design brand-consistent visuals for social media, marketing campaigns, and presentations",
      "Create illustrations, infographics, and visual assets for our website and blog",
      "Collaborate with the marketing team on campaign visuals and ad creatives",
      "Maintain and evolve our brand identity and design system",
      "Design pitch decks and client-facing materials",
      "Support the product team with UI assets when needed",
    ],
    skills: [
      "Proficiency in design tools (Figma, Adobe Creative Suite, or Canva Pro)",
      "Strong understanding of typography, colour theory, and visual hierarchy",
      "Ability to translate ideas into clean, professional visuals",
      "Experience creating designs for digital platforms (social media, web)",
      "Good communication and ability to receive and implement feedback",
    ],
    niceToHave: [
      "Motion graphics and video editing skills",
      "Experience with brand identity projects",
      "Familiarity with UI/UX design principles",
      "Portfolio showcasing diverse design work",
    ],
    applyNote: "There are no current openings in this department, but we are always interested in talented designers. Send us your portfolio and we will keep you in mind for future opportunities.",
  },
  {
    slug: "data-science-and-analytics", icon: BarChart3,
    title: "Data Science & Analytics",
    metaDescription: "Explore Data Science and Analytics roles at Zooft Technologies. Build dashboards, predictive models, and AI-driven insights for businesses across East Africa.",
    description: "Our data team helps businesses make sense of their information. As a data scientist or analyst at Zooft, you would build dashboards, create predictive models, design data pipelines, and deliver insights that drive real business decisions. You would work directly with clients to understand their data challenges and deliver solutions that create measurable impact.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Design and build custom analytics dashboards and reporting systems",
      "Develop predictive models and machine learning solutions",
      "Clean, transform, and analyse data from diverse sources",
      "Create clear data visualisations that communicate insights to non-technical stakeholders",
      "Collaborate with engineering teams to integrate analytics into software products",
      "Stay current with emerging tools and techniques in data science and AI",
    ],
    skills: [
      "Proficiency in Python, SQL, and data analysis libraries (pandas, NumPy, scikit-learn)",
      "Experience with data visualisation tools (D3.js, Recharts, Power BI, or Metabase)",
      "Understanding of statistical analysis and machine learning fundamentals",
      "Ability to communicate complex findings in simple, actionable terms",
      "Experience working with databases (PostgreSQL, MongoDB, or similar)",
    ],
    niceToHave: [
      "Experience with cloud data platforms (AWS, GCP, or Azure)",
      "Knowledge of deep learning frameworks (TensorFlow, PyTorch)",
      "Experience building real-time data pipelines",
      "Domain experience in fintech, agriculture, or healthcare data",
    ],
    applyNote: "There are no current openings in data science, but we regularly take on new analytics projects. Send us your CV and we will reach out when a suitable role opens.",
  },
  {
    slug: "software-engineering", icon: Code,
    title: "Software Engineering",
    metaDescription: "Explore Software Engineering roles at Zooft Technologies. Build secure, AI-powered web and mobile applications using React, Next.js, Node.js, Python, and more.",
    description: "Software engineers at Zooft build the products at the heart of everything we do — custom web and mobile applications, APIs, AI integrations, and data platforms. You would work in small, focused teams using modern tech stacks (React, Next.js, Node.js, Python, React Native) with a strong emphasis on security, clean code, and user experience.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Design, build, and maintain web and mobile applications",
      "Write clean, secure, well-tested code following best practices",
      "Collaborate with designers and product managers to deliver features",
      "Participate in code reviews and contribute to architectural decisions",
      "Integrate AI-powered features and third-party APIs",
      "Deploy and monitor applications in production environments",
    ],
    skills: [
      "Strong proficiency in JavaScript/TypeScript and at least one backend language (Node.js, Python)",
      "Experience with modern frontend frameworks (React, Next.js, or Vue.js)",
      "Understanding of RESTful APIs, databases, and server-side architecture",
      "Familiarity with version control (Git) and CI/CD workflows",
      "Commitment to writing secure, maintainable code",
    ],
    niceToHave: [
      "Experience with React Native or mobile development",
      "Knowledge of AI/ML integration and LLM APIs",
      "Experience with cloud platforms (AWS, Vercel, Docker)",
      "Contributions to open-source projects",
    ],
    applyNote: "There are no current openings for software engineers, but we grow our team as new projects come in. Send us your CV and GitHub profile and we will get in touch when a role opens.",
  },
  {
    slug: "ui-ux-design", icon: Figma,
    title: "UI/UX Design",
    metaDescription: "Explore UI/UX Design roles at Zooft Technologies. Design user-centered interfaces for web and mobile applications in a remote-first environment.",
    description: "UI/UX designers at Zooft are responsible for making our products intuitive, accessible, and enjoyable to use. You would conduct user research, create wireframes and prototypes, design pixel-perfect interfaces, and work closely with engineers to bring designs to life. Every product we build starts with understanding the people who will use it.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Conduct user research and translate findings into design decisions",
      "Create wireframes, user flows, and interactive prototypes",
      "Design responsive interfaces for web and mobile applications",
      "Build and maintain a design system with reusable components",
      "Collaborate with developers to ensure design fidelity in implementation",
      "Run usability tests and iterate based on feedback",
    ],
    skills: [
      "Proficiency in Figma (our primary design tool)",
      "Strong understanding of UX principles, accessibility, and responsive design",
      "Ability to create and communicate design rationale clearly",
      "Experience designing for both web and mobile platforms",
      "Portfolio demonstrating user-centred design thinking",
    ],
    niceToHave: [
      "Experience with design tokens and component libraries",
      "Knowledge of frontend development (HTML, CSS, React basics)",
      "Experience with motion design and micro-interactions",
      "Familiarity with design for B2B SaaS products",
    ],
    applyNote: "There are no current openings for UI/UX designers, but we are always interested in talented designers. Share your portfolio and we will reach out when an opportunity arises.",
  },
  {
    slug: "project-management", icon: Briefcase,
    title: "Project Management",
    metaDescription: "Explore Project Management roles at Zooft Technologies. Lead software projects, coordinate remote teams, and ensure successful delivery for clients across East Africa.",
    description: "Project managers at Zooft keep our projects on track and our clients happy. You would be the main point of contact between clients and our engineering teams — managing timelines, coordinating sprints, resolving blockers, and making sure every project delivers on its promises. Strong communication and organisational skills are essential in our remote-first environment.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Plan and manage software projects from kickoff to delivery",
      "Coordinate cross-functional teams (engineering, design, QA) in a remote setting",
      "Run sprint ceremonies — standups, planning, retrospectives",
      "Communicate project status, risks, and decisions to clients and stakeholders",
      "Manage project scope, timelines, and resource allocation",
      "Document requirements, decisions, and process improvements",
    ],
    skills: [
      "Experience managing software development projects",
      "Strong organisational and communication skills",
      "Familiarity with agile methodologies (Scrum, Kanban)",
      "Ability to manage multiple priorities in a fast-paced environment",
      "Comfortable using project management tools (Jira, Notion, Linear, or similar)",
    ],
    niceToHave: [
      "PMP, Scrum Master, or equivalent certification",
      "Technical background or understanding of software development",
      "Experience working with remote teams across time zones",
      "Client-facing project management experience",
    ],
    applyNote: "There are no current openings for project managers, but we are growing and will need strong PMs as our project pipeline expands. Get in touch and we will keep you on our radar.",
  },
  {
    slug: "quality-assurance", icon: Shield,
    title: "Quality Assurance",
    metaDescription: "Explore QA roles at Zooft Technologies. Ensure product quality through manual and automated testing for web and mobile applications.",
    description: "Quality assurance engineers at Zooft are the last line of defence before any product reaches users. You would design test plans, write automated tests, perform manual testing, and work with developers to catch and fix bugs before they ship. In a company that emphasises security-first development, QA plays a critical role in maintaining the trust our clients place in us.",
    hiring: false, openRoles: 0,
    responsibilities: [
      "Design and execute test plans for web and mobile applications",
      "Write and maintain automated test suites",
      "Perform manual testing including regression, integration, and exploratory testing",
      "Report and track bugs with clear reproduction steps",
      "Collaborate with developers to understand features and identify edge cases",
      "Contribute to improving our testing processes and CI/CD quality gates",
    ],
    skills: [
      "Experience with manual and automated testing methodologies",
      "Familiarity with testing frameworks (Cypress, Playwright, Jest, or similar)",
      "Understanding of web and mobile application architecture",
      "Strong attention to detail and analytical thinking",
      "Ability to communicate bugs and issues clearly to developers",
    ],
    niceToHave: [
      "Experience with API testing (Postman, REST clients)",
      "Knowledge of security testing basics (OWASP)",
      "Experience with performance and load testing",
      "ISTQB or equivalent certification",
    ],
    applyNote: "There are no current openings in QA, but quality is central to everything we do. If QA is your strength, we would love to hear from you for future roles.",
  },
  {
    slug: "internships-and-training", icon: GraduationCap,
    title: "Internships & Training",
    metaDescription: "Apply for remote internships and training programs at Zooft Technologies. Learn software development, data science, AI, design, project management, and more — hands-on, from anywhere.",
    description: "Our internship and training program is a structured, hands-on learning experience designed for students, recent graduates, career switchers, and anyone with a genuine desire to build real tech skills. You will learn from novice to expert level throughout the duration of your training, working on real personal and group projects alongside our senior team. This is not passive learning — you will write code, design interfaces, analyse data, and build things that work. The program is fully remote because we believe the future of work is remote, and learning to collaborate effectively across distances is itself a valuable skill you will carry for life.",
    hiring: true, openRoles: -1,
    isInternship: true,
    internshipTracks: [
      "Software Development (HTML, CSS, JavaScript, React, Python, Node.js)",
      "Graphics Design (Figma, Adobe Creative Suite, Canva, brand identity)",
      "UI/UX Design (user research, wireframing, prototyping, usability testing)",
      "Data Science & Analytics (Python, SQL, data visualisation, machine learning basics)",
      "AI & Machine Learning (LLM APIs, prompt engineering, AI integration, model training fundamentals)",
      "Project Management (agile methodologies, Scrum, stakeholder communication, tools)",
      "Digital Marketing (social media strategy, content creation, SEO, analytics)",
      "Microsoft Office Suite (Excel, Word, PowerPoint, Teams — professional productivity skills)",
      "Cloud & DevOps (AWS basics, Docker, CI/CD pipelines, version control with Git)",
    ],
    responsibilities: [
      "Progress from novice to expert through structured, hands-on learning modules",
      "Work on real personal and group projects — not hypothetical exercises",
      "Develop your own ideated project from zero to finish with guidance from Zooft seniors",
      "Acquire professional communication and collaboration skills through daily remote teamwork",
      "Participate in team standups, code reviews, and feedback sessions",
      "Present your work and progress to the team in regular showcase sessions",
      "Collaborate remotely using modern industry tools (Slack, GitHub, Figma, Notion)",
    ],
    skills: [
      "A genuine desire to learn and willingness to put in the work",
      "Basic computer literacy and reliable internet access",
      "Good written communication in English",
      "Self-discipline and time management skills for remote work",
      "Openness to feedback and a growth mindset",
    ],
    niceToHave: [
      "Some prior exposure to coding, design, or data (online courses, tutorials, personal projects)",
      "A laptop or desktop capable of running development tools",
      "Familiarity with collaborative tools (Google Workspace, Slack, GitHub)",
      "Previous volunteer or community involvement in tech",
    ],
    applyNote: "Our internship program is always open for applications. Training fees range from UGX 150,000 to 500,000 depending on the internship period and area of study. Apply through our form and we will get back to you for a detailed discussion.",
  },
];

const perks = [
  { icon: Globe,  text: "Fully remote — work from anywhere in the world" },
  { icon: Clock,  text: "Flexible hours that respect your schedule" },
  { icon: Heart,  text: "Compliance with employment laws of your country of residence" },
  { icon: Sprout, text: "Paid time off and vacation days" },
];

const internshipBenefits = [
  { icon: Rocket,      title: "Novice to Expert",             text: "Structured learning that takes you from the basics all the way to expert-level skills in your chosen track" },
  { icon: Code,        title: "Real Projects, Real Portfolio", text: "Work on personal and group projects — build things you can show employers, like your own e-commerce platform or data dashboard" },
  { icon: BookOpen,    title: "Your Own Innovation",          text: "Develop your own ideated project from zero to finish with support and guidance from Zooft seniors — this could be a life-changing innovation" },
  { icon: Handshake,   title: "Communication & Collaboration", text: "Gain professional communication and teamwork skills through daily remote collaboration using industry tools" },
  { icon: Star,        title: "Full-Time Job Opportunity",     text: "Outstanding interns get the chance to land a full-time role at Zooft Technologies after completing the program" },
  { icon: Award,       title: "Strong Recommendations",        text: "Receive strong professional recommendations from Zooft to any company of your choice when you complete the programme" },
  { icon: GraduationCap, title: "Academic Coordination",      text: "We coordinate with your university, institute, or school administration to ensure smooth internships for students doing academic placements" },
  { icon: Globe,       title: "Remote-First Experience",       text: "Learn to work remotely from day one — the future of work is remote, and the earlier you embrace it, the better positioned you are" },
];

// ─── Shared decorations ───────────────────────────────────────────────────────
const DotGrid = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.042]"
    style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
);

const Eyebrow = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>{label}</span>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RoleDetailContent({ slug }: { slug: string }) {
  const role = roles.find((r) => r.slug === slug)!;
  const Icon = roleIcons[role.slug] || Code;

  const mainRef = useRef<HTMLDivElement>(null);
  const mainVis = useInView(mainRef, { once: true, amount: 0.1 });

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.description,
    hiringOrganization: { "@type": "Organization", name: "Zooft Technologies", sameAs: "https://zoofttechnologies.com", logo: "/images/zooft logo.png" },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" } },
    jobLocationType: "TELECOMMUTE",
    employmentType: role.isInternship ? "INTERN" : "FULL_TIME",
    applicantLocationRequirements: { "@type": "Country", name: "Uganda" },
  };

  return (
    <>
      {role.hiring && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }} />
      )}

      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 55%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.10) 0%, transparent 65%)", filter: "blur(72px)" }} />
        <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
        <motion.div className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)", top: "44%" }}
          animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
            <Link href="/careers"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-green-400 text-xs font-semibold uppercase mb-10 transition-colors duration-200 group"
              style={{ letterSpacing: "0.14em" }}>
              <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
              Careers
              <span className="text-gray-700 mx-1">/</span>
              <span className="text-green-600">{role.title}</span>
            </Link>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 border border-green-500/25"
              style={{ background: "rgba(22,163,74,0.12)", backdropFilter: "blur(8px)", boxShadow: "0 0 36px rgba(22,163,74,0.22)" }}
            >
              <Icon className="h-9 w-9 text-green-400" strokeWidth={1.7} />
            </motion.div>

            <div>
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                <Eyebrow label="Careers" />
              </motion.div>
              <motion.h1
                variants={fadeUp} initial="hidden" animate="visible" custom={1}
                className="font-extrabold text-white mb-5"
                style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
              >
                {role.title}
              </motion.h1>

              {/* Status badges */}
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-400 border border-white/10"
                  style={{ background: "rgba(255,255,255,0.05)" }}>
                  <Globe size={11} className="text-green-500" />
                  Remote
                </span>
                {role.hiring ? (
                  role.openRoles === -1 ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-green-400 border border-green-700/50"
                      style={{ background: "rgba(22,163,74,0.10)" }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Always Open
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-green-400 border border-green-700/50"
                      style={{ background: "rgba(22,163,74,0.10)" }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      {role.openRoles} Open Role{role.openRoles > 1 ? "s" : ""}
                    </span>
                  )
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 border border-white/8"
                    style={{ background: "rgba(255,255,255,0.03)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700" /> No Current Openings
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. MAIN CONTENT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <DotGrid />

        <div ref={mainRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">

            {/* ── Main column ── */}
            <div className="lg:col-span-2 flex flex-col gap-10">

              {/* About this role */}
              <motion.div initial={{ opacity: 0, y: 32 }} animate={mainVis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
                <h2 className="font-bold text-white mb-4" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>About This Role</h2>
                <p className="text-gray-400" style={{ lineHeight: 1.88, wordSpacing: "0.03em" }}>{role.description}</p>
              </motion.div>

              {/* Internship tracks */}
              {role.isInternship && role.internshipTracks && (
                <motion.div initial={{ opacity: 0, y: 32 }} animate={mainVis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-bold text-white mb-5" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>Available Tracks</h2>
                  <div className="flex flex-col gap-3">
                    {role.internshipTracks.map((track, idx) => (
                      <motion.div key={idx}
                        initial={{ opacity: 0, x: 16 }}
                        animate={mainVis ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
                        className="flex items-start gap-3.5 px-5 py-4 rounded-2xl border border-green-900/40 hover:border-green-700/50 transition-all duration-300"
                        style={{ background: "rgba(22,163,74,0.05)" }}
                      >
                        <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-green-500/22"
                          style={{ background: "rgba(22,163,74,0.14)" }}>
                          <Check size={12} className="text-green-400" strokeWidth={2.5} />
                        </div>
                        <p className="text-gray-300 text-sm" style={{ lineHeight: 1.7 }}>{track}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Responsibilities */}
              {[
                { label: role.isInternship ? "What You Will Do" : "Responsibilities", items: role.responsibilities, delay: 0.1 },
                { label: role.isInternship ? "What We Look For" : "Required Skills", items: role.skills, delay: 0.16 },
              ].map(({ label, items, delay }) => (
                <motion.div key={label} initial={{ opacity: 0, y: 32 }} animate={mainVis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-bold text-white mb-5" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>{label}</h2>
                  <ul className="flex flex-col gap-3">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3.5 text-gray-400 text-sm" style={{ lineHeight: 1.75 }}>
                        <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-green-500/22"
                          style={{ background: "rgba(22,163,74,0.12)" }}>
                          <Check size={12} className="text-green-500" strokeWidth={2.5} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}

              {/* Nice to have */}
              <motion.div initial={{ opacity: 0, y: 32 }} animate={mainVis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                <h2 className="font-bold text-white mb-5" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>Nice to Have</h2>
                <ul className="flex flex-col gap-3">
                  {role.niceToHave.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-500 text-sm" style={{ lineHeight: 1.75 }}>
                      <span className="text-green-900 font-bold mt-0.5 flex-shrink-0 leading-none">+</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Internship benefits grid */}
              {role.isInternship && (
                <motion.div initial={{ opacity: 0, y: 32 }} animate={mainVis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-bold text-white mb-6" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>What You Will Gain</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {internshipBenefits.map((benefit, idx) => {
                      const BenefitIcon = benefit.icon;
                      return (
                        <div key={idx}
                          className="group relative rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 p-5 transition-all duration-400"
                          style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 border border-green-500/22"
                            style={{ background: "rgba(22,163,74,0.12)" }}>
                            <BenefitIcon size={15} className="text-green-400" strokeWidth={1.8} />
                          </div>
                          <h3 className="font-bold text-white mb-1.5 text-sm group-hover:text-green-100 transition-colors duration-300" style={{ letterSpacing: "-0.01em" }}>{benefit.title}</h3>
                          <p className="text-gray-500 text-xs" style={{ lineHeight: 1.8 }}>{benefit.text}</p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="flex flex-col gap-5">

              {/* Apply card */}
              <motion.div initial={{ opacity: 0, x: 30 }} animate={mainVis ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="lg:sticky lg:top-28 flex flex-col gap-5">

                <div className="relative rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-400"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                  <div className="p-7">
                    <h3 className="font-bold text-white mb-3" style={{ fontSize: "1.15rem", letterSpacing: "-0.015em" }}>
                      {role.hiring ? "Apply Now" : "Interested?"}
                    </h3>
                    <p className="text-gray-400 text-sm mb-6" style={{ lineHeight: 1.85 }}>{role.applyNote}</p>

                    {role.isInternship ? (
                      <>
                        <a
                          href="https://forms.gle/8gJgGx97GH4pTKWE7"
                          target="_blank" rel="noopener noreferrer"
                          className="group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white mb-3 transition-all duration-300 hover:scale-[1.01]"
                          style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
                        >
                          Apply for Internship <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </a>
                        <div className="rounded-xl px-4 py-3 mb-3 border border-green-900/40" style={{ background: "rgba(22,163,74,0.06)" }}>
                          <p className="text-xs text-gray-400 text-center leading-relaxed">
                            Training fees:{" "}
                            <span className="font-bold text-green-400">UGX 150,000 — 500,000</span>
                            <br />depending on period & area of study
                          </p>
                        </div>
                      </>
                    ) : role.hiring ? (
                      <Link href="/contact"
                        className="group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white mb-3 transition-all duration-300 hover:scale-[1.01]"
                        style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
                      >
                        Get In Touch <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ) : (
                      <Link href="/contact"
                        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white mb-3 border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
                        style={{ letterSpacing: "0.03em" }}
                      >
                        Send Your CV <ArrowUpRight size={13} />
                      </Link>
                    )}

                    <p className="text-[11px] text-gray-600 text-center">contact@zoofttechnologies.com</p>
                  </div>
                </div>

                {/* Perks card */}
                <div className="relative rounded-2xl overflow-hidden border border-green-900/50"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #4ade80, #16a34a, transparent)" }} />
                  <div className="p-7">
                    <h3 className="font-bold text-white mb-5" style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}>What We Offer</h3>
                    <div className="flex flex-col gap-4">
                      {perks.map(({ icon: PerkIcon, text }, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border border-green-500/22"
                            style={{ background: "rgba(22,163,74,0.12)" }}>
                            <PerkIcon size={14} className="text-green-400" strokeWidth={1.8} />
                          </div>
                          <p className="text-gray-400 text-sm" style={{ lineHeight: 1.75 }}>{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.09) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Explore More" />
          </motion.div>

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-5"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
          >
            Browse All{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Departments
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-xl mx-auto mb-10"
            style={{ lineHeight: 1.85 }}
          >
            Not the right fit? Browse all our departments and find where you belong.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link href="/careers"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}>
              View All Roles
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} custom={4}
            className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-green-800" />
            <p className="text-sm font-semibold italic text-green-700" style={{ letterSpacing: "0.07em" }}>The better way to do it.</p>
            <span className="h-px w-12 bg-green-800" />
          </motion.div>
        </div>
      </section>
    </>
  );
}