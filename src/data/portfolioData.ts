export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problemStatement?: string;
  solution?: string;
  highlights?: string[];
  tags: string[];
  category: "AI/ML" | "Full Stack";
  github: string;
  demo?: string;
  imageClass: string;
  bentoClass: string;
}

export interface SkillItem {
  name: string;
  status?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  description: string;
  isAIHighlighted?: boolean;
  skills: SkillItem[];
}

export interface Job {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  kanjiSymbol?: string;
  deptLabel: string;
  certificateUrl?: string;
}

export const portfolioData = {
  personal: {
    name: "Tushar Gupta",
    role: "AI & Software Developer",
    tagline: "Building Intelligent Applications & AI-Powered Solutions.",
    description:
      "I build intelligent applications, AI-powered solutions, and scalable web experiences. Passionate about solving real-world problems through AI, automation, and modern software development.",
    bio: [
      "I am a B.Tech Computer Science Engineering student at BML Munjal University (graduating in 2027), focused on AI development, AI agents, workflow automation, backend engineering, and full-stack software development.",
      "I build practical AI-powered applications and end-to-end web systems—ranging from local LLM fine-tuning and RAG pipelines to scalable REST APIs and modern React/Next.js interfaces. Previously, I worked as a UI/UX Design Intern at Rannlab Technologies (June–July 2025), designing interfaces and admin dashboards."
    ],
    stats: [
      { label: "DSA Solved", value: "229" },
      { label: "Projects", value: "15+" }
    ],
    socials: {
      github: "https://github.com/Tushar-1208-cyber",
      linkedin: "https://www.linkedin.com/in/tushar-gupta-52b6a5292/",
      leetcode: "https://leetcode.com/u/tushargupta1208/",
      email: "tushargupta1208@gmail.com",
      phone: "+91 9351635646",
      resume: "/resume.pdf",
      resumeDrive: "https://drive.google.com/file/d/1rTYt_5BwTcPd782tjRS1GH933kiPk3pg/view?usp=sharing"
    }
  },

  skills: [
    {
      id: "ai-ml",
      title: "AI / Machine Learning",
      badge: "CORE AI FOCUS",
      description: "Developing machine learning, deep learning, and NLP pipelines with Python, PyTorch, TensorFlow, and spaCy.",
      isAIHighlighted: true,
      skills: [
        { name: "Machine Learning" },
        { name: "Deep Learning" },
        { name: "NLP" },
        { name: "TensorFlow" },
        { name: "PyTorch" },
        { name: "Keras" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "spaCy" }
      ]
    },
    {
      id: "ai-dev",
      title: "AI Development & Automation",
      badge: "APPLIED AI & LLMS",
      description: "Integrating LLMs, structured prompts, and external AI APIs into practical applications and automated workflows.",
      isAIHighlighted: true,
      skills: [
        { name: "LLM Integration" },
        { name: "AI Application Development" },
        { name: "Prompt Engineering" },
        { name: "AI API Integration" },
        { name: "Workflow Automation" }
      ]
    },
    {
      id: "languages",
      title: "Programming Languages",
      badge: "CORE LANGUAGES",
      description: "Multi-paradigm programming across AI engineering, systems problem-solving, web development, and relational queries.",
      skills: [
        { name: "Python" },
        { name: "C++" },
        { name: "JavaScript" },
        { name: "Java" },
        { name: "SQL" }
      ]
    },
    {
      id: "backend",
      title: "Backend Development",
      badge: "APIS & SERVICES",
      description: "Building structured backend services, authentication flows, and RESTful APIs for web and AI workloads.",
      skills: [
        { name: "FastAPI" },
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "REST APIs" }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      badge: "WEB INTERFACES",
      description: "Building responsive, accessible user interfaces and full-stack MERN applications.",
      skills: [
        { name: "React" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "MERN Stack" }
      ]
    },
    {
      id: "databases",
      title: "Databases",
      badge: "DATA PERSISTENCE",
      description: "Designing document and relational data models for production applications.",
      skills: [
        { name: "MongoDB" },
        { name: "MySQL" },
        { name: "Firebase" }
      ]
    },
    {
      id: "tools",
      title: "Developer Tools",
      badge: "WORKFLOW & DESIGN",
      description: "Version control, containerization, Linux environments, and UI/UX prototyping.",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "VS Code" },
        { name: "Figma" }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "astro-ai",
      title: "Astro-AI",
      subtitle: "Local LLM Educational Platform with FastAPI, MongoDB & Next.js",
      description: "Privacy-focused educational web application built with a Next.js frontend, FastAPI backend, MongoDB persistence, JWT + bcrypt authentication, and a locally hosted TinyLlama model for AI generation.",
      longDescription: "Astro-AI is an educational platform that runs AI generation using a locally hosted TinyLlama model instead of external cloud LLM APIs. Built with a Next.js frontend and a Python FastAPI backend, it uses MongoDB for data storage and secures user accounts with JWT authentication and bcrypt password hashing.",
      problemStatement: "Educational tools that rely on cloud LLM APIs introduce recurring token costs and send student and teacher data to third-party servers.",
      solution: "Hosts a fine-tuned TinyLlama model locally behind a FastAPI backend paired with a Next.js frontend, using MongoDB for persistence and JWT with bcrypt for secure authentication.",
      highlights: [
        "AI generation powered by a locally hosted TinyLlama model (no cloud LLM APIs)",
        "Next.js frontend connected to a Python FastAPI backend",
        "MongoDB database for storing user accounts and educational data",
        "JWT authentication with bcrypt password hashing",
        "Automated quiz generation and study support workflows"
      ],
      tags: ["Next.js", "FastAPI", "Python", "TinyLlama", "MongoDB", "JWT", "bcrypt", "TailwindCSS"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/Astro-AI--Gen-Ai_Project",
      demo: "https://astro-ai-genai-fso7meubz-tushar-1208-cybers-projects.vercel.app",
      imageClass: "from-violet-600/20 via-indigo-600/20 to-blue-600/20",
      bentoClass: "md:col-span-2"
    },
    {
      id: "agripest",
      title: "AgriPest – AI-Powered Pest Detection for Farmers",
      subtitle: "Bilingual Crop Protection & Pest Identification PWA",
      description: "Bilingual (English/Hindi) agricultural PWA with a Flask backend, Gemini Vision integration for pest and crop disease identification, SQLite persistence, image upload history, and import/export support.",
      longDescription: "AgriPest is an AI-powered pest detection and crop protection web application built for farmers. It pairs a bilingual (English and Hindi) frontend PWA with a Flask backend, integrating Gemini Vision and an EfficientNetB0 classifier for image-based pest identification, SQLite database persistence for identification history, and data import/export functionality.",
      problemStatement: "Farmers often lack accessible, bilingual tools to quickly identify agricultural pests and keep organized records of field observations.",
      solution: "Combines a Flask backend and Gemini Vision integration with image upload, SQLite-backed identification history, English/Hindi localization, and import/export functionality.",
      highlights: [
        "Flask backend deployed on Hugging Face Spaces with Vercel PWA frontend",
        "Gemini Vision integration for image-based pest and crop disease identification",
        "SQLite database persistence for storing identification records and image history",
        "English and Hindi localization across the user interface",
        "Import and export functionality for saved identification records"
      ],
      tags: ["Python", "Flask", "Gemini Vision", "TensorFlow / Keras", "SQLite", "JavaScript", "PWA"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/AI_PROJECT",
      demo: "https://agripest-ai.vercel.app/",
      imageClass: "from-emerald-600/20 via-teal-600/20 to-blue-600/20",
      bentoClass: "md:col-span-1"
    },
    {
      id: "ai-website-generator",
      title: "AI Website Generator",
      subtitle: "Prompt-to-Website AI Builder with Live Preview Sandbox",
      description: "Generates responsive websites from natural language prompts using Google Gemini AI, featuring iterative chat refinement, a live code preview sandbox, and Drizzle/Neon persistence.",
      longDescription: "A full-stack AI web builder that translates natural language prompts into responsive websites. Integrates Google Gemini AI with an interactive chat workflow to refine generated layouts, backed by Clerk authentication and Drizzle ORM with Neon PostgreSQL.",
      problemStatement: "Rapidly prototyping and iterating on responsive web layouts from scratch slows down early-stage product development.",
      solution: "Connects Google Gemini AI to a Next.js 15 editor and live preview sandbox, allowing users to generate, inspect, and iteratively refine layouts with session persistence.",
      highlights: [
        "Natural language to responsive website generation using Google Gemini AI",
        "Interactive chat-based UI refinement workflow",
        "Live code editor and preview sandbox",
        "Clerk authentication with saved project sessions",
        "Drizzle ORM + Neon Serverless PostgreSQL persistence"
      ],
      tags: ["Next.js 15", "Google Gemini AI", "TypeScript", "TailwindCSS", "Drizzle ORM", "Neon DB", "Clerk Auth"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/AI-Website_Generator",
      demo: "https://ai-website-generator-gamma-gold.vercel.app",
      imageClass: "from-blue-600/20 via-violet-600/20 to-indigo-600/20",
      bentoClass: "md:col-span-1"
    },
    {
      id: "ai-customer-sentiment",
      title: "AI Customer Sentiment Analysis & Business Insight Engine",
      subtitle: "Aspect-Based NLP Analytics & Review Intelligence Pipeline",
      description: "NLP pipeline analyzing customer reviews with Aspect-Based Sentiment Analysis (ABSA) to surface feature-level satisfaction, churn signals, and interactive business insights.",
      longDescription: "An NLP and machine learning business intelligence pipeline built in Python. Performs Aspect-Based Sentiment Analysis (ABSA) on product reviews to extract specific product attributes and measure feature-level sentiment, surfaced through an interactive Streamlit dashboard.",
      problemStatement: "Standard positive/negative review scores hide which specific product features (such as battery, camera, or pricing) are driving customer dissatisfaction.",
      solution: "Uses transformer-based NLP and Aspect-Based Sentiment Analysis (ABSA) in Python to extract product aspects, score per-feature sentiment, and visualize trends in Streamlit.",
      highlights: [
        "Aspect-Based Sentiment Analysis (ABSA) for feature-level sentiment scoring",
        "End-to-end Python NLP preprocessing and vectorization pipeline",
        "Transformer embeddings combined with Scikit-Learn baselines",
        "Interactive analytics dashboard built with Streamlit and Matplotlib",
        "Automated keyword trend and negative-feedback signal extraction"
      ],
      tags: ["Python", "NLP / ABSA", "Transformers", "Scikit-Learn", "Pandas", "Matplotlib", "Streamlit"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/AI-Customer_Sentiment_Analysis_and_Business_Insight_Engline_Using_NLP",
      demo: "https://ai-customer-sentiment-engine.vercel.app",
      imageClass: "from-indigo-600/20 via-purple-600/20 to-blue-600/20",
      bentoClass: "md:col-span-2"
    },
    {
      id: "insuremate-ai",
      title: "InsureMate-AI",
      subtitle: "Multi-Model RAG Assistant for Insurance Policy Analysis",
      description: "AI-powered insurance policy assistant using Retrieval-Augmented Generation (RAG) and a multi-model pipeline (Qwen 2.5, CodeLlama, Phi-3 Mini) to answer and validate policy questions.",
      longDescription: "InsureMate-AI helps users understand complex insurance policy documents through natural language Q&A. It combines RAG-based semantic retrieval with automatic question complexity routing across Qwen 2.5 and CodeLlama, followed by answer validation with Phi-3 Mini inside a Dockerized setup.",
      problemStatement: "Insurance policy documents are dense and legalistic, making it difficult for policyholders to find accurate coverage answers without hallucinations.",
      solution: "Retrieves relevant policy clauses via RAG, routes simple vs. complex queries to Qwen 2.5 or CodeLlama, and validates grounded responses using Phi-3 Mini.",
      highlights: [
        "Document upload and RAG-based semantic retrieval over policy text",
        "Automatic query complexity classification and multi-model routing",
        "Qwen 2.5 for fast queries and CodeLlama for complex reasoning",
        "Answer validation stage using Phi-3 Mini for grounded responses",
        "Containerized with Docker for reproducible deployment"
      ],
      tags: ["Python", "RAG", "Qwen 2.5", "CodeLlama", "Phi-3 Mini", "Docker"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/InsureMate-AI",
      imageClass: "from-purple-600/20 via-fuchsia-600/20 to-blue-600/20",
      bentoClass: "md:col-span-1"
    },
    {
      id: "prescripto",
      title: "Prescripto",
      subtitle: "Full-Stack Healthcare & Teleconsultation Platform",
      description: "MERN stack doctor consultation and appointment platform with role-based access (Patient, Doctor, Admin), concurrency-safe slot booking, WebRTC video calls, and Stripe/Razorpay payments.",
      longDescription: "A full-stack healthcare booking and teleconsultation system built on the MERN stack. Implements role-based portals for patients, doctors, and administrators, atomic slot locking to prevent double-booking, live WebRTC video consultations, and Stripe/Razorpay payment workflows.",
      problemStatement: "Clinic scheduling systems frequently suffer from concurrent slot double-bookings and fragmented teleconsultation and payment workflows.",
      solution: "Implements three-tier role-based access control on Node.js/Express/MongoDB with atomic booking locks, WebRTC + Socket.io video rooms, and integrated Stripe/Razorpay payments.",
      highlights: [
        "Three-tier role-based portals: Patient, Doctor, and Admin",
        "Atomic scheduling locks preventing double-booking of appointment slots",
        "Real-time WebRTC video consultations and Socket.io chat",
        "Stripe and Razorpay payment integration with webhook handling",
        "Digital prescription management and appointment history"
      ],
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "WebRTC", "Socket.io", "Stripe", "Razorpay", "TailwindCSS"],
      category: "Full Stack",
      github: "https://github.com/Tushar-1208-cyber/Prescripto",
      demo: "https://prescripto-frontend-kappa-coral.vercel.app",
      imageClass: "from-emerald-500/20 via-teal-600/20 to-blue-600/20",
      bentoClass: "md:col-span-1"
    },
    {
      id: "credit-card-management",
      title: "Credit Card Management System",
      subtitle: "Banking Operations & Risk-Control Portal",
      description: "Web-based credit card account management and risk-control portal built with Next.js, React, TypeScript, and PostgreSQL supporting multi-role banking workflows and billing automation.",
      longDescription: "A credit card account management and risk-control web application simulating retail banking operations. Provides dedicated workflows for Administrators, Employees, Managers, and Customers to manage card issuance, process transactions, generate weekly billing statements, and monitor account risk.",
      problemStatement: "Retail credit card operations require strict role separation across customers, staff, managers, and admins alongside accurate transaction and delinquency tracking.",
      solution: "Provides a type-safe Next.js + PostgreSQL portal with four role-based interfaces, automated weekly billing statements, audit logging, and a risk analysis module.",
      highlights: [
        "Four-role access control: Administrator, Employee, Manager, and Customer",
        "Credit account issuance, transaction processing, and payment tracking",
        "Automated weekly billing statement generation",
        "Administrative action audit logs and credit risk evaluation module",
        "Built with Next.js, React, TypeScript, PostgreSQL, and Tailwind CSS"
      ],
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "TailwindCSS"],
      category: "Full Stack",
      github: "https://github.com/Tushar-1208-cyber/Credit_Card_Management_System",
      demo: "https://credit-card-management-system-main.vercel.app",
      imageClass: "from-blue-500/20 via-cyan-600/20 to-indigo-600/20",
      bentoClass: "md:col-span-1"
    },
    {
      id: "securepatch",
      title: "SecurePatch",
      subtitle: "Automated AI Vulnerability Scanner & Patch Verification",
      description: "Automated security pipeline that detects vulnerabilities in Python repositories via Bandit AST scans and synthesizes regression-tested patches using local LLMs inside Docker.",
      longDescription: "An AI-assisted vulnerability detection and patch verification system for Python codebases. Combines Bandit AST static analysis with local LLM code synthesis and executes generated patches inside isolated Docker test runners to verify fixes.",
      problemStatement: "Static analysis tools flag security vulnerabilities in codebases, but triaging findings and writing verified fixes remains manual and time-consuming.",
      solution: "Pairs Bandit AST vulnerability scanning with AST context extraction and local LLM patch generation, validating each candidate fix inside isolated Docker test containers.",
      highlights: [
        "Automated Bandit AST static vulnerability scanning",
        "AST source context extraction for targeted patch synthesis",
        "Multi-LLM evaluation of patch compilation and test pass rates",
        "Isolated Docker container execution for patch verification",
        "FastAPI backend with CI/CD regression test workflow"
      ],
      tags: ["Python", "FastAPI", "Docker", "Bandit AST", "LLM Code Synthesis", "CI/CD Pipeline"],
      category: "AI/ML",
      github: "https://github.com/Tushar-1208-cyber/SecurePatch",
      demo: "https://securepatch-4hgfxjcaj-tushar-1208-cybers-projects.vercel.app",
      imageClass: "from-rose-600/20 via-purple-600/20 to-indigo-600/20",
      bentoClass: "md:col-span-1"
    }
  ] as Project[],

  experience: [
    {
      id: "rannlab",
      role: "UI/UX Design Intern",
      company: "Rannlab Technologies Pvt. Ltd.",
      period: "June 2025 – July 2025",
      location: "Internship",
      description: "Designed user-centric UI/UX prototypes and high-fidelity interfaces using Figma. Created promotional creatives, marketing designs, and visual content using Canva. Actively contributed to the VetGPT Super Admin Panel Development project, designing interactive interface designs, dashboards, and responsive web elements.",
      skills: ["Figma", "Canva", "UI/UX Prototyping", "Admin Panel Design", "Wireframing", "Visual Design"],
      kanjiSymbol: "壱",
      deptLabel: "DESIGN LAB"
    }
  ] as Job[]
};
