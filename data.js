/**
 * Central Portfolio Data File
 * Saved automatically from the local Portfolio Editor
 */

window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Siddaray Bhajabalakar",
    "monogram": "SB",
    "targetRole": "Full-Stack & AI/NLP Developer",
    "experienceLevel": "MCA Student · Fresher",
    "location": "Bengaluru, India",
    "availability": "Open to internships & full-time roles",
    "valueStatement": "MCA student building full-stack web applications and practical NLP pipelines with Python, TypeScript, React, and FastAPI.",
    "photo": "assets/photo-cutout.webp",
    "photoAlt": "Portrait of Siddaray Bhajabalakar",
    "resumeUrl": "",
    "siteUrl": "https://siddaraybhajabalakar2002-ctrl.github.io/portfolio/"
  },
  "terminal": [
    {
      "cmd": "whoami",
      "out": "siddaray.bhajabalakar"
    },
    {
      "cmd": "cat role.txt",
      "out": "Full-Stack & AI/NLP Developer"
    },
    {
      "cmd": "ls ./core-stack",
      "out": "python  typescript  react  fastapi  flask  docker"
    },
    {
      "cmd": "cat location.txt",
      "out": "Bengaluru, India // MCA 2025–2026"
    },
    {
      "cmd": "echo $STATUS",
      "out": "Open to internships & full-time roles",
      "highlight": true
    }
  ],
  "links": {
    "email": "siddaraybhajabalakar2002@gmail.com",
    "linkedin": "https://www.linkedin.com/in/siddaray-bhajabalakar",
    "github": "https://github.com/siddaraybhajabalakar2002-ctrl"
  },
  "about": [
    "I am a Master of Computer Applications (MCA) student at Administrative Management College, Bengaluru, focused on building reliable full-stack software and applied NLP systems.",
    "Across my projects, I work end-to-end — from TypeScript, React, Node.js, and Prisma backends with role-based access control to Python APIs using Flask, FastAPI, scikit-learn, and LLM integrations."
  ],
  "projects": [
    {
      "title": "Mini ERP + CRM Operations Portal",
      "category": "Full-Stack Web App",
      "image": "assets/projects/mini-erp-crm.svg",
      "imageAlt": "Mini ERP and CRM dashboard preview showing 4-role RBAC workspace, inventory velocity, and locked sales challans",
      "video": "",
      "problem": "Wholesale and distribution teams need consistent customer tracking, inventory auditing, and invoicing without stock errors or altered historical prices.",
      "contribution": "Built a full-stack operations portal with JWT authentication, 4-role RBAC (Admin, Sales, Warehouse, Accounts), CRM follow-ups, low-stock alerts, immutable audit logs, atomic Prisma stock transactions, and server-side PDF invoice export.",
      "tools": [
        "TypeScript",
        "React 18",
        "Vite",
        "Node.js",
        "Express",
        "Prisma ORM",
        "SQLite / PostgreSQL",
        "PDFKit",
        "Docker"
      ],
      "result": "Prevents negative stock levels, locks pricing snapshots on sales challans, and ships with Docker Compose, Nginx config, and a Postman API collection.",
      "liveUrl": "",
      "githubUrl": "https://github.com/siddaraybhajabalakar2002-ctrl/mini-erp-crm",
      "attribution": ""
    },
    {
      "title": "Cyber Threat Intelligence (CTI) Pipeline",
      "category": "NLP · Security · API",
      "image": "assets/projects/cti-pipeline.svg",
      "imageAlt": "CTI pipeline preview illustrating 4-stage IOC extraction, MITRE ATT&CK mapping, and NetworkX knowledge graph",
      "video": "",
      "problem": "Security analysts spend significant manual effort extracting indicators and attack techniques from unstructured threat reports.",
      "contribution": "Extended an open-source CTI pipeline into a four-stage workflow covering regex/NLP IOC extraction, MITRE ATT&CK tactic and technique mapping, entity relation extraction, queryable knowledge graphs, a Flask REST API, and Docker packaging.",
      "tools": [
        "Python",
        "Flask",
        "spaCy",
        "NetworkX",
        "LLM Integration",
        "REST API",
        "Docker"
      ],
      "result": "Converts raw threat reports into structured IOCs, mappings across 100+ ATT&CK techniques, graph queries, and summarized intelligence briefs with cross-platform CLI launchers.",
      "liveUrl": "",
      "githubUrl": "https://github.com/siddaraybhajabalakar2002-ctrl/threat-intelligence-cti-analysis",
      "attribution": "Academic extension based on open-source work by Anand Binu Arjun."
    },
    {
      "title": "Resume Screening Agent",
      "category": "AI · FastAPI · CLI",
      "image": "assets/projects/resume-screening.svg",
      "imageAlt": "Resume Screening Agent interface preview showing weighted semantic scoring, matched skills, and CSV or JSON export",
      "video": "",
      "problem": "Reviewing large batches of resumes across mixed file formats against a job description is slow and inconsistent.",
      "contribution": "Developed both a CLI pipeline and a FastAPI web app that parse PDF, DOCX, and TXT resumes, score candidates using weighted semantic similarity (sentence embeddings with TF-IDF fallback), skill overlap, and experience matching, with optional LLM reasoning.",
      "tools": [
        "Python",
        "FastAPI",
        "Uvicorn",
        "scikit-learn",
        "sentence-transformers",
        "pdfplumber",
        "python-docx",
        "OpenAI / Anthropic"
      ],
      "result": "Exports ranked shortlists as CSV and JSON with matched/missing skills and transparent score breakdowns; runs fully locally without requiring API keys.",
      "liveUrl": "",
      "githubUrl": "https://github.com/siddaraybhajabalakar2002-ctrl/resume-screening-agent",
      "attribution": ""
    },
    {
      "title": "Amazon Review Sentiment Analysis",
      "category": "ML · Full-Stack",
      "image": "assets/projects/amazon-sentiment.svg",
      "imageAlt": "Amazon Review Sentiment Analysis preview showing sentiment distribution chart, confusion matrix, and AI-generated likelihood feed",
      "video": "",
      "problem": "Shoppers and product teams find it difficult to evaluate genuine product sentiment across high volumes of reviews, including potentially AI-generated text.",
      "contribution": "Built a full-stack app pairing a React 18 dashboard with a JWT-protected Flask API for ML/NLP sentiment classification, AI-generated review detection, SQLite query history, and visual model evaluation charts.",
      "tools": [
        "Python",
        "Flask",
        "scikit-learn",
        "NLTK",
        "VADER",
        "PyTorch",
        "Transformers",
        "React 18",
        "Chart.js",
        "SQLite"
      ],
      "result": "Provides sentiment predictions, AI-likelihood checks, persistent review history, and an evaluation view with confusion matrices and tuning reports.",
      "liveUrl": "",
      "githubUrl": "https://github.com/siddaraybhajabalakar2002-ctrl/amazon-sentiment-analysis",
      "attribution": ""
    }
  ],
  "skills": [
    {
      "category": "Languages",
      "items": [
        "Python",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Shell / PowerShell"
      ]
    },
    {
      "category": "Frontend",
      "items": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React.js",
        "REST API integration",
        "Git",
        "Docker"
      ]
    },
    {
      "category": "Backend & APIs",
      "items": [
        "Node.js",
        "Express.js",
        "FastAPI",
        "Flask",
        "Uvicorn",
        "REST APIs"
      ]
    },
    {
      "category": "ML, NLP & Data",
      "items": [
        "scikit-learn",
        "spaCy",
        "NLTK",
        "sentence-transformers",
        "PyTorch",
        "Transformers",
        "NetworkX",
        "LLM Integration"
      ]
    },
    {
      "category": "Databases & ORM",
      "items": [
        "PostgreSQL",
        "SQLite",
        "Prisma ORM"
      ]
    },
    {
      "category": "DevOps & Tooling",
      "items": [
        "Docker",
        "Docker Compose",
        "Git & GitHub",
        "Postman",
        "PDFKit"
      ]
    }
  ],
  "timeline": [
    {
      "type": "Education",
      "title": "Master of Computer Applications (MCA)",
      "organization": "Administrative Management College, Bengaluru",
      "period": "2024 – 2026",
      "highlights": [
        "Focused on full-stack web engineering, natural language processing, machine learning, and cybersecurity intelligence.",
        "Completed academic project extending a Cyber Threat Intelligence (CTI) NLP/LLM analysis pipeline with IOC extraction, MITRE ATT&CK mapping, and knowledge graph APIs."
      ]
    },
    {
      "type": "Projects",
      "title": "Full-Stack & Applied AI Engineering",
      "organization": "Independent & Academic Portfolio",
      "period": "2024 – 2026",
      "highlights": [
        "Built 4 end-to-end systems spanning TypeScript/React/Prisma RBAC portals, FastAPI semantic search pipelines, and Flask ML dashboards.",
        "Containerized services with Docker Compose, Nginx reverse proxies, automated API collections, and local-first inference fallbacks."
      ]
    },
    {
      "type": "Certification",
      "title": "Introduction to AI & ML",
      "organization": "Infosys Springboard",
      "period": "April 6, 2025",
      "image": "assets/certificates/infosys-intro-ai-ml.jpg",
      "imageAlt": "Infosys Springboard Program Completion Certificate for Introduction to AI & ML awarded to Siddaray Bhajabalakar on April 6, 2025",
      "credentialUrl": "https://verify.onwingspan.com",
      "highlights": [
        "Successfully completed the Introduction to AI & ML program completion certificate issued by Infosys Limited (Education, Training & Assessment).",
        "Verifiable via QR code on the certificate at verify.onwingspan.com."
      ]
    },
    {
      "type": "Certification",
      "title": "Gemini for Bharat Challenge",
      "organization": "Sattva Human · Google for Education",
      "period": "Participation",
      "image": "assets/certificates/gemini-for-bharat.jpg",
      "imageAlt": "Certificate of Participation for the Gemini for Bharat Challenge awarded to Siddaray Bhajabalakar by Sattva Human and Google for Education",
      "credentialUrl": "https://www.sattvahuman.com",
      "highlights": [
        "Awarded Certificate of Participation for attending the Gemini for Bharat Challenge conducted by Sattva Human in collaboration with Google for Education."
      ]
    }
  ],
  "footerNote": "No build step · Vanilla HTML/CSS/JS · Lazy Three.js & GSAP via CDN"
};
