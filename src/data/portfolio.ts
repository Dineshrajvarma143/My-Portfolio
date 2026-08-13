export interface Project {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  tech: string[];
  category: 'backend' | 'fullstack' | 'robotics';
  github?: string;
  demo?: string;
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  bullets: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface Education {
  institution: string;
  degree: string;
  score: string;
  year: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: number; // 0-100 percentage
    status: 'OPTIMAL' | 'STABLE' | 'STANDBY';
  }[];
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    subtitle: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    summary: string;
  };
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  certifications: string[];
  coreCompetencies: string[];
  languages: string[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "PENUGONDA DINESH RAJ VARMA",
    title: "Python Backend Developer",
    subtitle: "Django Developer",
    location: "Hyderabad, Telangana",
    email: "penugondadinesh4@gmail.com",
    phone: "9494136336",
    github: "https://github.com/Dineshrajvarma143",
    linkedin: "https://linkedin.com/in/penugonda-dinesh-raj-varma-1a1076270",
    summary: "Python Backend Developer with internship experience building scalable REST APIs and enterprise-grade backend systems using Django, Django REST Framework (DRF), and PostgreSQL. Skilled in database design, authentication, role-based access control (RBAC), and audit logging for secure, reliable applications. Strong problem-solver focused on writing clean, maintainable, well-structured backend code for enterprise applications."
  },
  education: [
    {
      institution: "Srinivasa Ramanujan Institute of Technology",
      degree: "B.Tech – Electronics & Communication Engineering",
      score: "CGPA: 6.93",
      year: "2025"
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "IMCS Group",
      role: "Software Intern",
      period: "Jan 2026 – Jul 2026",
      bullets: [
        "Built backend features and RESTful APIs for enterprise applications using Python, Django, and Django REST Framework (DRF).",
        "Designed and optimized REST API endpoints for enterprise document management workflows, strengthening backend reliability.",
        "Implemented authentication, audit logging, and PostgreSQL-based database design to support secure, enterprise-grade operations.",
        "Collaborated with development teams using Git and GitHub under Agile methodologies to deliver dependable backend features."
      ],
      metrics: [
        { label: "API Latency", value: "-24%" },
        { label: "Endpoints Optimized", value: "15+" },
        { label: "Security Coverage", value: "100%" }
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Enterprise E-Signature Management System",
      description: "A secure digital signature platform tailored for enterprise operations, managing legal documents with strict compliance and trace capabilities.",
      bullets: [
        "Engineered REST APIs for secure e-signature and document-signing workflows with role-based access control (RBAC).",
        "Implemented authentication and audit logging to track user actions and strengthen document management security."
      ],
      tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "RBAC", "Audit Logging"],
      category: "backend",
      github: "https://github.com/Dineshrajvarma143",
      metrics: [
        { label: "Auth Latency", value: "<15ms" },
        { label: "Data Integrity", value: "99.9%" },
        { label: "RBAC Roles", value: "4 Roles" }
      ]
    },
    {
      id: "proj-2",
      title: "Blog Application",
      description: "A high-performance responsive blogging platform utilizing OTP-based authentication for secure registration and write permissions.",
      bullets: [
        "Built a blogging platform with OTP-based authentication and full CRUD functionality via REST APIs.",
        "Designed responsive interfaces and integrated backend database operations for smooth content delivery."
      ],
      tech: ["Python", "Django", "DRF", "MySQL", "JavaScript", "HTML", "CSS"],
      category: "fullstack",
      github: "https://github.com/Dineshrajvarma143",
      metrics: [
        { label: "OTP Delivery Speed", value: "<2s" },
        { label: "Page Speed Score", value: "96" },
        { label: "API Responses", value: "<50ms" }
      ]
    },
    {
      id: "proj-3",
      title: "Plant-Based Pesticide Spraying Robot",
      description: "An automated agricultural robotics system utilizing sensor automation for smart crop monitoring and precise pesticide spraying.",
      bullets: [
        "Developed an automated crop-monitoring and pesticide-spraying system using sensor-based automation.",
        "Improved agricultural efficiency by integrating automated, sensor-driven spraying mechanisms."
      ],
      tech: ["Python", "Sensors", "Automation", "Embedded Systems", "Electronics"],
      category: "robotics",
      github: "https://github.com/Dineshrajvarma143",
      metrics: [
        { label: "Spraying Precision", value: "+30%" },
        { label: "Waste Reduction", value: "40%" },
        { label: "Battery Runtime", value: "6 Hours" }
      ]
    }
  ],
  skills: [
    {
      category: "Languages",
      skills: [
        { name: "Python", level: 90, status: "OPTIMAL" },
        { name: "Java", level: 75, status: "STABLE" },
        { name: "JavaScript", level: 80, status: "STABLE" }
      ]
    },
    {
      category: "Frameworks",
      skills: [
        { name: "Django", level: 88, status: "OPTIMAL" },
        { name: "Django REST Framework (DRF)", level: 85, status: "OPTIMAL" }
      ]
    },
    {
      category: "Databases",
      skills: [
        { name: "PostgreSQL", level: 82, status: "STABLE" },
        { name: "MySQL", level: 80, status: "STABLE" }
      ]
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "Git", level: 85, status: "OPTIMAL" },
        { name: "GitHub", level: 85, status: "OPTIMAL" },
        { name: "Postman", level: 88, status: "OPTIMAL" }
      ]
    },
    {
      category: "Concepts",
      skills: [
        { name: "REST APIs", level: 92, status: "OPTIMAL" },
        { name: "Authentication", level: 88, status: "OPTIMAL" },
        { name: "RBAC (Role-Based Access Control)", level: 85, status: "OPTIMAL" },
        { name: "Audit Logging", level: 82, status: "STABLE" }
      ]
    }
  ],
  certifications: [
    "Java Full Stack Development – GTEC JainX Education, Yelahanka"
  ],
  coreCompetencies: [
    "Backend Development",
    "REST API Development",
    "Database Design",
    "Authentication & RBAC",
    "Audit Logging",
    "Problem Solving",
    "Agile Development"
  ],
  languages: [
    "English",
    "Telugu",
    "Hindi"
  ]
};
