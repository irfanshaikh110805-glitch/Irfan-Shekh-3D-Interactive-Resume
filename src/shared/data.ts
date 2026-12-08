export interface Project {
  id: string
  title: string
  description: string
  fullDescription?: string
  type: 'web' | 'mobile' | 'fullstack'
  technologies: string[]
  fullTechnologies?: string[]
  image: string
  demoUrl?: string
  githubUrl?: string
  highlights: string[]
  color: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'CaseSight AI — Indian AI Legal Operating System',
    description: 'A production-ready AI-powered legal intelligence platform built for Indian Law. CaseSight AI automates litigation management, chronologies, and document workflows, featuring an intelligent API gateway with failover support, hybrid semantic search, and an advanced mixed-mode OCR pipeline.',
    type: 'fullstack',
    technologies: ['Next.js 15', 'React 19', 'Supabase', 'pgvector', 'Google Gemini AI', 'Upstash Redis', 'Inngest', 'Resend'],
    image: '/casesight-new.webp',
    demoUrl: 'https://casesight-ai.onrender.com/',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/casesight-ai',
    highlights: [
      'Intelligent API Gateway',
      'Hybrid Legal Search',
      'Mixed-Mode OCR Pipeline',
      'Procedural Intelligence'
    ],
    color: '#dc2626'
  },
  {
    id: '2',
    title: 'AI Architecture Generator',
    description: 'Production-ready full-stack application that transforms plain English project ideas into comprehensive system architectures using Google Gemini AI, featuring JWT authentication, Redis caching, and real-time diagram generation.',
    type: 'fullstack',
    technologies: ['Python', 'FastAPI', 'React 19', 'Google Gemini AI', 'PostgreSQL', 'Redis', 'Docker'],
    image: '/ai-architecture-generator.webp',
    demoUrl: 'https://ai-architecture.onrender.com/',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/AI-Architecture-Generator',
    highlights: [
      'AI-Powered Architecture Generation',
      'Real-time ER Diagrams',
      '30% API Cost Reduction',
      '75%+ Test Coverage'
    ],
    color: '#f59e0b'
  },
  {
    id: '3',
    title: 'MediGuardian AI — Full-Stack Clinical Health Platform',
    description: 'Full-stack AI-assisted healthcare hub uniting clinical lab OCR with strict data provenance, DICOM imaging, skin lesion screening, interactive 3D WebGL anatomy, encrypted WebRTC telemedicine, and SMART on FHIR interoperability across 18 integrated tools.',
    fullDescription: 'Built MediGuardian AI (v7.0), a multi-service healthcare platform with a React 18 frontend, Node.js/Express API backend, Python/Flask AI microservice, and Supabase PostgreSQL database with Row-Level Security (RLS). Integrates 18 clinical & educational workflow modules—including guided symptom triage across 500+ reference conditions, LOINC/UCUM lab report OCR with SHA-256 deduplication and PDF export, DICOM imaging review, ABCDE skin lesion screening, RxNorm & openFDA medication safety checks, PHQ-9 mental health wellness tracking, an interactive Three.js 3D anatomy atlas, encrypted WebRTC video consultations, and a SMART on FHIR / HL7 v2 interoperability hub secured with BYOK encrypted AI API keys and country-aware emergency SOS alerts.',
    type: 'fullstack',
    technologies: ['React 18', 'Node.js', 'Express', 'Python', 'Flask', 'Supabase', 'Three.js (WebGL)', 'WebRTC', 'Socket.IO', 'Tailwind CSS', 'SMART on FHIR'],
    fullTechnologies: ['React 18', 'Vite 6', 'Tailwind CSS', 'TanStack Query', 'Three.js', 'Node.js', 'Express', 'Python', 'Flask', 'Supabase (PostgreSQL + RLS)', 'Socket.IO', 'WebRTC', 'jsPDF', 'Tesseract.js', 'dicom-parser', 'ioredis'],
    image: '/medigu.webp',
    demoUrl: 'https://mediguardian-frontend.onrender.com',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/mediguardian-ai',
    highlights: [
      'AI Symptom Checker (500+ reference conditions & triage)',
      'AI Lab Report OCR (LOINC/UCUM, SHA-256 provenance & PDF export)',
      'AI Medical Imaging (DICOM viewer & X-ray / CT / MRI workflows)',
      'AI-Assisted Skin Analysis (computer-vision dermatology screening)',
      'Mole Monitoring (clinical ABCDE rule & progression tracking)',
      'Interactive 3D Anatomy Atlas (Three.js / WebGL organ explorer)',
      'Smart Medication Tracker (RxNorm & openFDA safety alerts)',
      'Prescription & Medication Manager (Rx digitization & refills)',
      'Telemedicine & Consultations (encrypted WebRTC video & Socket.IO)',
      'Clinical Decision Support (CDS guidelines & care-gap detection)',
      'Healthcare Interoperability Hub (SMART on FHIR, CDS Hooks 2.0 & HL7 v2)',
      'Mental Health & Wellness (PHQ-9 tracking & guided stress relief)',
      'AI Health Coach (personalized milestones & habit coaching)',
      'AI Nutrition & Meal Planner (macro tracking & meal plans)',
      'Family Health Management (dependent & elderly caregiver profiles)',
      'Health Insurance Wallet (policy cards, coverage & claims)',
      'Clinical Reminders (multi-channel dose & appointment alerts)',
      'Global Outbreak Tracker (real-time epidemiological heatmaps)',
      'Country-Aware SOS (112/911), Supabase RLS & BYOK AES Security'
    ],
    color: '#f59e0b'
  },
  {
    id: '4',
    title: 'Fruit & Vegetable Disease Detection System',
    description: 'Created an AI-based image classification system using TensorFlow MobileNetV2 and a Flask API for real-time fruit and vegetable disease detection.',
    type: 'web',
    technologies: ['Python', 'TensorFlow', 'MobileNetV2', 'Flask'],
    image: '/detect-fruit-vegetable.webp',
    demoUrl: 'https://fruit-veg-disease-detection-1.onrender.com',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/fruit-veg-disease-detection',
    highlights: [
      'AI Classification',
      'Image Recognition',
      'Real-time Detection',
      'Mobile Optimized'
    ],
    color: '#eab308'
  },
    {
    id: '5',
    title: 'Hotel Everest Family Restaurant',
    description: 'A full-featured restaurant booking and food ordering platform with authentic Indian cuisine menu, table reservations, shopping cart, and user authentication.',
    type: 'fullstack',
    technologies: ['React', 'Supabase', 'Authentication', 'Responsive Design'],
    image: '/restaurant-hero.webp',
    demoUrl: 'https://hoteleverestfamilyrestaurant.netlify.app/',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/restaurant-management-system-with-online-ordering-table-booking',
    highlights: [
      'Table Booking System',
      'Menu Management',
      'User Authentication',
      'Mobile Responsive'
    ],
    color: '#f97316'
  },
  {
    id: '6',
    title: 'Interactive Portfolio Website',
    description: 'A modern portfolio website featuring interactive animations, smooth transitions, and responsive design built with React and Framer Motion.',
    type: 'web',
    technologies: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    image: '/portfolio-website.webp',
    demoUrl: 'https://irfanshaikhportfolio.netlify.app/',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/Irfan-Shekh-3D-Interactive-Resume',
    highlights: [
      'Interactive Animations',
      'Responsive Design',
      'Modern UI',
      'Performance Optimized'
    ],
    color: '#f59e0b'
  },
  {
    id: '7',
    title: 'HeavyDuty Parts — Industrial E-Commerce',
    description: 'Full-stack industrial hardware e-commerce platform (AdiSync Solutions) for selling heavy machinery parts in India. Features WhatsApp checkout, a rotating hero banner, product catalog with categories, search & filtering, and INR currency support.',
    type: 'fullstack',
    technologies: ['React 19', 'TypeScript', 'Hono', 'Cloudflare Workers', 'Tailwind CSS', 'Netlify'],
    image: '/heavydutyparts-shop.webp',
    demoUrl: 'https://heavydutyparts-shop.netlify.app',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/heavydutyparts-or-heavyduty-parts',
    highlights: [
      'WhatsApp Checkout',
      'Product Catalog & Search',
      'Cloudflare Workers API',
      'Responsive Design'
    ],
    color: '#d97706'
  },
  {
    id: '9',
    title: 'Padma Cinematic — Cinematography & Photography Portfolio',
    description: 'A modern, cinematic-style portfolio website designed for showcasing professional photography, videography, and cinematography services. Features event bookings, inquiry forms, and multi-channel client communication.',
    type: 'web',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Lucide React'],
    image: '/padamacinematic.webp',
    demoUrl: 'https://padmacinematic.vercel.app/',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/padma-cinematic',
    highlights: [
      'Cinematic Hero & Auto-Slideshow',
      'Photography & Video Galleries',
      'Event Bookings & Inquiry Options',
      'Multi-Channel Contact Integration'
    ],
    color: '#f59e0b'
  },
  {
    id: '8',
    title: 'CyberGuard AI Security Platform',
    description: 'Enterprise-grade cybersecurity platform combining machine learning threat detection with advanced reporting capabilities. Features real-time security analysis, automated vulnerability assessment, and comprehensive dashboard for security professionals.',
    type: 'fullstack',
    technologies: ['Python', 'TensorFlow', 'React', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Elasticsearch'],
    image: '/cyberguard-platform.webp',
    demoUrl: '#',
    githubUrl: 'https://github.com/irfanshaikh110805-glitch/phishing-detection-ml-tool',
    highlights: [
      'ML Threat Detection',
      'Real-time Analysis',
      'Advanced Reporting',
      'Security Dashboard'
    ],
    color: '#dc2626'
  }
]

export interface Skill {
  name: string
  level: number
  color: string
  category: string
}

export const skills: Skill[] = [
  { name: 'Python', level: 92, color: '#3776ab', category: 'Programming' },
  { name: 'JavaScript', level: 88, color: '#f7df1e', category: 'Programming' },
  { name: 'TypeScript', level: 82, color: '#3178c6', category: 'Programming' },
  { name: 'Java', level: 78, color: '#007396', category: 'Programming' }, // Fixed: Official Java blue
  { name: 'React.js', level: 90, color: '#61dafb', category: 'Frontend' },
  { name: 'HTML5 & CSS3', level: 92, color: '#e34f26', category: 'Frontend' },
  { name: 'Tailwind CSS', level: 85, color: '#06b6d4', category: 'Frontend' },
  { name: 'Framer Motion', level: 80, color: '#0055ff', category: 'Frontend' },
  { name: 'Node.js', level: 82, color: '#339933', category: 'Backend' },
  { name: 'Flask', level: 85, color: '#000000', category: 'Backend' },
  { name: 'Spring Boot', level: 78, color: '#6db33f', category: 'Backend' },
  { name: 'Express.js', level: 78, color: '#000000', category: 'Backend' },
  { name: 'REST APIs', level: 88, color: '#009688', category: 'Backend' }, // Fixed: Teal/turquoise for APIs
  { name: 'MongoDB', level: 80, color: '#47a248', category: 'Databases' },
  { name: 'MySQL', level: 82, color: '#4479a1', category: 'Databases' },
  { name: 'Supabase', level: 78, color: '#3ecf8e', category: 'Databases' },
  { name: 'NoSQL', level: 75, color: '#4db33d', category: 'Databases' }, // Fixed: Green for databases
  { name: 'TensorFlow', level: 78, color: '#ff6f00', category: 'AI/ML' },
  { name: 'MobileNetV2', level: 75, color: '#ff6f00', category: 'AI/ML' },
  { name: 'Keras', level: 72, color: '#d00000', category: 'AI/ML' },
  { name: 'NLP', level: 70, color: '#0066cc', category: 'AI/ML' },
  { name: 'Computer Vision', level: 72, color: '#ff6f00', category: 'AI/ML' },
  { name: 'OCR', level: 75, color: '#0066cc', category: 'AI/ML' },
  { name: 'RAG', level: 73, color: '#0066cc', category: 'AI/ML' },
  { name: 'Git & GitHub', level: 88, color: '#181717', category: 'Tools' },
  { name: 'Docker', level: 70, color: '#2496ed', category: 'Tools' },
  { name: 'Vite', level: 82, color: '#646cff', category: 'Tools' },
  { name: 'VS Code', level: 90, color: '#007acc', category: 'Tools' },
  { name: 'Postman', level: 80, color: '#ff6c37', category: 'Tools' },
  { name: 'JWT Auth', level: 82, color: '#000000', category: 'Tools' },
  { name: 'Render', level: 85, color: '#46e3b7', category: 'Deployment' },
  { name: 'Netlify', level: 88, color: '#00c7b7', category: 'Deployment' }
]

export interface Milestone {
  year: string
  title: string
  description: string
  color: string
  align: 'left' | 'right'
}

export const milestones: Milestone[] = [
  {
    year: '2023',
    title: 'Started BCA — Smt Kumudben Debar College',
    description: 'Began Bachelor of Computer Applications at RCUB, Vijayapura. Focused on core CS: Data Structures, DBMS, Web Technologies, Software Engineering, OOP, and AI fundamentals.',
    color: 'milestone-amber',
    align: 'left'
  },
  {
    year: 'Jan 2024 – May 2024',
    title: 'Full-Stack Development Intern — Smt Kumudben Darbar College',
    description: 'Academic internship building responsive web modules with HTML5, CSS3, JavaScript & Flask. Implemented MySQL DB integration, designed RESTful API endpoints, and reduced load time by 30% through code refactoring.',
    color: 'milestone-orange',
    align: 'right'
  },
  {
    year: 'Jan 2026 – Feb 2026',
    title: 'Java Full Stack Intern — MTD, Mysuru',
    description: 'Completed a full-stack development internship building applications with ReactJS, Spring Boot, and MongoDB under expert mentorship from MTD.',
    color: 'milestone-amber',
    align: 'left'
  },
  {
    year: 'Jun 2026 – Jul 2026',
    title: 'Machine Learning Intern — SkillCraft Technology',
    description: 'Developed ML models for classification tasks and participated in data preprocessing, feature engineering, and model evaluation workflows.',
    color: 'milestone-yellow',
    align: 'right'
  },
  {
    year: '2023 – 2026',
    title: 'BCA Graduate — Industry-Ready Professional',
    description: 'Completed Bachelor of Computer Applications with 9+ deployed production projects, 3 internships, 12 certifications, and expertise in AI/ML, full-stack development, and scalable cloud deployments.',
    color: 'milestone-orange',
    align: 'left'
  }
]
