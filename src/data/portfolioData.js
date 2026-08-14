export const portfolioData = {
  personal: {
    name: "Simon Teye Kabu",
    role: "Frontend & Backend Engineer",
    tagline: "I like owning a problem end to end — from designing the API to shipping the interface people actually use.",
    bio: "My core stack is JavaScript, TypeScript, React, Node.js, Express, and MongoDB. I genuinely enjoy the community side of tech — swapping ideas, learning from other devs, and staying plugged into what people are building. I'm looking for a full-stack role where I can grow fast and contribute from day one.",
    location: "Accra, Ghana",
    email: "kabusimon123@gmail.com",
    avatar: "https://avatars.githubusercontent.com/u/182374205?v=4",
    status: "Open for Opportunities",
    resumeUrl: "#resume",
  },

  stats: [
    { label: "GitHub Repos", value: "6+" },
    { label: "Projects Shipped", value: "3+" },
    { label: "Core Stack", value: "JS / TS" },
    { label: "Location", value: "Accra 🇬🇭" }
  ],

  accounts: [
    {
      id: "github",
      platform: "GitHub",
      username: "@Simon123kabu",
      url: "https://github.com/Simon123kabu",
      icon: "Github",
      category: "coding",
      badge: "6 Repos",
      description: "My code repositories — projects, experiments, and everything I've shipped.",
      color: "#e2e8f0"
    },
    {
      id: "linkedin",
      platform: "LinkedIn",
      username: "Simon Teye Kabu",
      url: "https://www.linkedin.com/in/simon-kabu-8a9aa1384",
      icon: "Linkedin",
      category: "professional",
      badge: "Connect",
      description: "Professional profile, career timeline, and open to networking.",
      color: "#0a66c2"
    },
    {
      id: "x",
      platform: "X (Twitter)",
      username: "@mrnopeace",
      url: "https://x.com/mrnopeace",
      icon: "Twitter",
      category: "social",
      badge: "Follow",
      description: "Where I share thoughts on tech, building in public, and what I'm working on.",
      color: "#e7e9ea"
    },
    {
      id: "email",
      platform: "Email",
      username: "kabusimon123@gmail.com",
      url: "mailto:kabusimon123@gmail.com",
      icon: "Mail",
      category: "professional",
      badge: "Direct Contact",
      description: "Best way to reach me for job opportunities or project collaborations.",
      color: "#ea4335"
    }
  ],

  skills: [
    {
      category: "Frontend",
      icon: "Layout",
      items: [
        { name: "React.js", level: 88 },
        { name: "JavaScript (ES6+)", level: 92 },
        { name: "TypeScript", level: 78 },
        { name: "HTML5 & CSS3", level: 90 }
      ]
    },
    {
      category: "Backend & APIs",
      icon: "Server",
      items: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "REST API Design", level: 82 },
        { name: "MongoDB & Mongoose", level: 80 }
      ]
    },
    {
      category: "Tools & Workflow",
      icon: "Wrench",
      items: [
        { name: "Git & GitHub", level: 88 },
        { name: "Vite / Build Tools", level: 80 },
        { name: "Vercel Deployment", level: 85 },
        { name: "VS Code", level: 95 }
      ]
    }
  ],

  projects: [
    {
      id: "real-estate-platform",
      title: "Real Estate Platform",
      category: "Fullstack",
      description: "A full-stack real estate web application with property listings, search & filtering, user authentication, agent management, rate limiting middleware, and a responsive dashboard. Built with a React frontend and a Node/Express/MongoDB backend.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "JavaScript", "CSS"],
      github: "https://github.com/Simon123kabu/Real-estate-plarform",
      demoUrl: "https://real-estate-plarform.vercel.app",
      featured: true,
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "gourmet-haven",
      title: "Gourmet Haven",
      category: "Frontend",
      description: "A restaurant/food web application with a modern interface, menu browsing, and interactive UI components. Built as a React SPA with Tailwind CSS, deployed on Vercel.",
      techStack: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      github: "https://github.com/Simon123kabu/Gourmet-Haven",
      demoUrl: "https://gourmet-haven-seven.vercel.app",
      featured: true,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "gpa-calculator",
      title: "GPA Calculator",
      category: "Frontend",
      description: "A GPA calculator tool built for university students to track their semester grades, compute cumulative GPA, and plan their academic path — clean, fast, and mobile-friendly.",
      techStack: ["JavaScript", "React", "Vite"],
      github: "https://github.com/Simon123kabu/GPACalculator",
      demoUrl: "https://gpa-calculator-r8dv.vercel.app",
      featured: false,
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80"
    }
  ],

  experience: [
    {
      role: "Support Engineer Intern — Backend Development",
      company: "COLDSiS Ghana Ltd",
      type: "Internship",
      period: "Jun 2026 – Aug 2026",
      location: "Accra, Ghana",
      description: "Owned the full backend of PropertyConnect Ghana — a live real estate listing platform built to replace the chaos of social-media listings with a structured, role-based system. Designed and shipped a Node.js / Express REST API from scratch, implemented JWT authentication with agent and buyer roles, wired up MongoDB Atlas, and deployed to Render. Worked closely with a frontend intern to keep the API aligned with the evolving React / Vite interface. The platform is live in production.",
      highlights: [
        "Architected and built the entire backend REST API (Node.js + Express + MongoDB)",
        "Implemented JWT-based auth with role-based access control (agents & buyers)",
        "Shipped features: property listings, search & filtering, favourites, dashboards",
        "Deployed backend on Render; frontend collaborator deployed to Vercel",
        "Collaborated daily with frontend intern to keep API contract aligned"
      ],
      url: "https://real-estate-plarform.vercel.app"
    }
  ],

  education: [
    {
      degree: "BSc Information Technology",
      institution: "University of Professional Studies, Accra (UPSA)",
      period: "2023 – Present",
      location: "Accra, Ghana",
      description: "Currently a Level 400 student studying Information Technology. Building real-world skills alongside the degree — the backend internship at COLDSiS Ghana was part of this journey."
    }
  ]
};
