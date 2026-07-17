import { Project, ExperienceItem, AchievementItem, SkillCategory } from './types';

export const PERSONAL_INFO = {
  fullName: "Shaun Tshimangadzo Madabeni",
  firstName: "Shaun",
  title: "Full-Stack Software Engineer & IT Professional",
  bioShort: "Dedicated experienced full-stack software engineer with expertise in React, Node.js, PHP, mobile development, server administration, and network operations.",
  bioLong: "I’m a multi-skilled IT professional with a strong foundation in React.js, Node.js, and mobile development, as well as systems support, server administration, and networking. I bridge the gap between clean code and reliable infrastructure, building responsive, user-friendly applications and ensuring smooth operation of support systems. My expertise includes interactive React components, RESTful API design, database systems, custom WordPress themes, and advanced troubleshooting.",
  email: "tshimangadzoshaun21@gmail.com",
  phone: "+27 82 497 1491",
  location: "Cosmo City, Johannesburg, SA",
  github: "https://github.com/Shaun2003/",
  linkedin: "https://www.linkedin.com/in/shaun-madabeni-371011261/",
  yearsExperience: "2+",
  completedProjects: "15+",
};

export const PROJECTS: Project[] = [
  {
    id: "sean-stream",
    title: "Sean Stream",
    description: "A high-performance web streaming application featuring video players, content hubs, dynamic grids, and responsive playback.",
    longDescription: "A fully featured digital entertainment platform modeled on modern streaming hubs. Integrates real-time data streaming, multi-category layout grids, interactive search filters, and optimized video playback wrappers with full custom player controls. Built on robust TypeScript standards to secure seamless, responsive navigation across devices.",
    url: "https://sean-stream.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "YouTube API", "Tailwind CSS", "AV Playback"],
    category: "web",
    features: [
      "Dynamic video playback engine with customizable player speeds and quality",
      "Full integration with Supabase for user playlist saving and history",
      "Responsive category grid with slide layouts and animated transitions",
      "Intuitive search bar with query debouncing and autocomplete recommendations"
    ]
  },
  {
    id: "sean-snaps-v2",
    title: "Sean Snaps V2",
    description: "A low-latency real-time photo sharing and messaging social platform featuring instant WebRTC calling.",
    longDescription: "An advanced, real-time social application designed for low-latency multimedia interactions. Integrates WebRTC connection pipelines for instantaneous voice and video modules. Features real-time state listeners, push-event architectures, and client-side message encryption keys.",
    url: "https://sean-snaps-edyk.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "TypeScript", "Node.js", "WebRTC", "WebSockets", "Supabase", "Tailwind CSS"],
    category: "social",
    features: [
      "End-to-end peer video/voice calls utilizing secure WebRTC handshakes",
      "WebSocket-based group message broadcasting and typing indicators",
      "Realtime Supabase client listeners for dynamic message thread rehydration",
      "Animated swipe layouts and instant media preview tools"
    ]
  },
  {
    id: "greenleaf",
    title: "Greenleaf Dispensary",
    description: "A premium medicinal herbal e-commerce application featuring dynamic cart state and organic cataloging.",
    longDescription: "A plant-themed medical herbal and wellness storefront catalog. Built with focus on interactive browsing, multi-attribute catalog filters (by dose, effect, and species), custom fluid checkout forms, and lightweight local storage synchronization to preserve shopping carts across user sessions.",
    url: "https://greenleaf-dispensary.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "JavaScript", "Tailwind CSS", "Context API", "Local Persistence", "Framer Motion"],
    category: "ecommerce",
    features: [
      "Responsive medical catalog with detailed terpene/effect breakdown guides",
      "Client-side active cart calculation with fluid item quantities adding/removing",
      "Multi-facet category filtering with immediate rendering animations",
      "Elegant botanical visual design using warm earth tones and typography"
    ]
  },
  {
    id: "l-e-l-i-x-i-r",
    title: "L'Élixir Skincare",
    description: "An editorial-grade luxury skincare promotional landing and custom product display site.",
    longDescription: "A high-end product presentation site showcasing a premium cosmetic and skincare catalog. Centers on luxury aesthetics, massive editorial type layouts, fluid layout-shifting animations, custom product detail galleries, and rich interactive visual storytelling.",
    url: "https://l-e-l-i-x-i-r.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "Vite", "Tailwind CSS", "Motion", "Editorial UI", "Fluid Galleries"],
    category: "ecommerce",
    features: [
      "Ultra-polished minimalist user interface following premium cosmetics aesthetics",
      "Smooth layout scroll triggers and elegant element parallax positioning",
      "Interactive scent/skin-type match helper with instant customized outputs",
      "Visual product cards containing smooth detailed magnifying hover transitions"
    ]
  },
  {
    id: "nexus-electronics",
    title: "Nexus Electronics",
    description: "A dark-themed high-tech smart appliance and custom electronics e-commerce interface.",
    longDescription: "A technical device showcase and digital appliance retailer interface. Adopts a modern neon-cyber industrial design language to highlight hardware specifications, featuring live performance comparisons, responsive cart updates, and interactive mock inventory status checks.",
    url: "https://nexus-electronics-theta.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "TypeScript", "Tailwind CSS", "Spec Comparison", "Custom Filters", "Interactive Spec Grid"],
    category: "ecommerce",
    features: [
      "Interactive appliance specification side-by-side comparison tables",
      "Cyber-dark tech theme with vivid high-contrast color indicators",
      "Real-time item availability counters and mock delivery calculation",
      "Dynamic search filters with slider selectors for price and power rating parameters"
    ]
  },
  {
    id: "sean-snaps",
    title: "Sean Snaps",
    description: "A photography-first social hub with encrypted multimedia messaging and realtime listeners.",
    longDescription: "A core precursor of the Snaps social ecosystem. Establishes clean real-time subscription pipes using Supabase PostgreSQL triggers, handles heavy visual uploads, and provides customized image filter overlays directly in-browser.",
    url: "https://sean-snaps.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "Supabase", "Node.js", "PostgreSQL", "Image Upload", "Tailwind CSS"],
    category: "social",
    features: [
      "Direct cloud photo uploading with automatic scaling and metadata extraction",
      "Instant feedback hearts, shares, and structured nested commenting lists",
      "Contact discovery widgets and customizable user avatar configuration",
      "Offline-first visual caching layer using responsive image loading strategies"
    ]
  },
  {
    id: "sean-stream-ios",
    title: "iOS Sean Stream",
    description: "A conceptual iOS mobile app companion for movie and video streaming pipelines.",
    longDescription: "Designed for mobile systems, this companion platform brings the Sean Stream catalog into native iOS UI layouts using Expo and SwiftUI styling, complete with custom playback states and dynamic player scaling.",
    url: "https://sound-stream-mobile.vercel.app",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["Expo", "SwiftUI", "AVFoundation", "MediaPlayer", "Supabase Mobile"],
    category: "mobile",
    features: [
      "Native gesture playback systems including swipe-to-dismiss and double-tap-to-skip",
      "Optimized battery-saving lock screen audio play controls",
      "Dynamic background matching that adapts UI gradients to active movie artwork",
      "Cross-device progress syncing that updates in real-time between Web and Mobile"
    ]
  },
  {
    id: "maglo-finance",
    title: "Maglo Finance & E-Hailing",
    description: "A multi-platform ride booking and micro-financial budgeting dashboard.",
    longDescription: "A dual-dashboard concept tracking micro-finance analytics and coordinates for an e-hailing service interface. Employs advanced canvas maps, data charting libraries, and dynamic ride-fare estimation parameters.",
    url: "https://e-hailing-three.vercel.app",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["React", "Node.js", "Supabase", "Recharts", "Geolocation", "Leaflet Maps"],
    category: "web",
    features: [
      "Live interactive vector map visualizing vehicle markers and route tracks",
      "Financial data visualization dashboards with monthly expenses breakdown bars",
      "Dynamic estimation engines computing price, wait-time, and route length details",
      "Custom layout sidebar supporting collapsible profiles and notifications"
    ]
  },
  {
    id: "shauns-portfolio-v1",
    title: "Shaun's Legacy Portfolio",
    description: "The previous version of Shaun's personal software engineering and IT operations portfolio.",
    longDescription: "A beautiful personal portal showing Shaun's technical skills, biography, and professional experiences. Highly responsive and fully styled to introduce his comprehensive software capabilities.",
    url: "https://shauns-portfolio.vercel.app/",
    githubUrl: "https://github.com/Shaun2003/",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
    category: "web",
    features: [
      "Interactive scroll-spy navigation tracking active sections fluidly",
      "Comprehensive showcase of technical credentials, background, and certifications"
    ]
  },
  {
    id: "maboneng-restaurant",
    title: "Maboneng Restaurant",
    description: "A polished culinary showcase and menu system for a contemporary restaurant in Johannesburg's cultural hub.",
    longDescription: "A visually rich and modern web platform representing a bespoke restaurant in Maboneng, Johannesburg. Built for interactive browsing of dish selections and modern restaurant hospitality.",
    url: "https://shaun2003.github.io/Maboneng-Restaurant/",
    githubUrl: "https://github.com/Shaun2003/Maboneng-Restaurant",
    tags: ["HTML5", "CSS3", "JavaScript", "Interactive Menus", "Bespoke UI", "GitHub Pages"],
    category: "ecommerce",
    features: [
      "Curated visual menu arrays with categorized smooth filters",
      "Sophisticated layout elements matching a premium cultural dining aesthetic"
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    date: "2023 - Current",
    title: "WordPress & React.js Developer | Freelancer",
    company: "Independent Freelancing",
    description: "Designing and engineering responsive, high-performance web applications, custom themes, single-page applications (SPAs), and WordPress plugins. Focused on visual polishing, backend API integrations, and robust database setups.",
    tags: ["WordPress", "React.js", "TypeScript", "PHP", "MySQL", "Git"]
  },
  {
    id: "exp-2",
    date: "2024 - 2025",
    title: "Systems Support Engineer | Training & Projects",
    company: "Advanced Assessments & Training",
    description: "Troubleshooting hardware, OS, and server issues. Administered active directory trees, user permissions, backup policies, network diagnostics, and remote desktop services.",
    tags: ["Windows OS", "Linux OS", "Active Directory", "Network Diagnostics", "System Security"]
  },
  {
    id: "exp-3",
    date: "2025",
    title: "Network Technician Specialist",
    company: "Cisco Network Academy",
    description: "Configured and maintained switches, routers, VLAN trunks, and firewalls. Focused on Wi-Fi optimization, DNS/DHCP administration, Wireshark traffic inspection, and secure networking architectures.",
    tags: ["Cisco iOS", "Routing & Switching", "Wireshark", "DNS/DHCP", "VLANs", "Network Security"]
  },
  {
    id: "exp-4",
    date: "2023 - 2024",
    title: "Systems Development Engineer",
    company: "Advanced Assessments & Training",
    description: "Architected backends, SQL databases, and custom scripts using Java and Python. Optimized systems synchronization, RESTful API pathways, and container deployments.",
    tags: ["Java", "Python", "C#", "SQL Databases", "Docker", "RESTful APIs"]
  },
  {
    id: "exp-5",
    date: "2023 - 2024",
    title: "Full-Stack Software Engineering Fellow",
    company: "ALX Africa",
    description: "Rigorous software engineering curriculum covering shell scripting, backend structures, full-stack application development, systems operations, and modern frontend design.",
    tags: ["JavaScript", "Node.js", "PostgreSQL", "AWS", "Bash Scripting", "React"]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Foundational C# with Microsoft",
    issuer: "FreeCodeCamp",
    year: 2025,
    credentialUrl: "https://www.freecodecamp.org/certification/Shaun23/foundational-c-sharp-with-microsoft",
    iconType: "csharp"
  },
  {
    id: "ach-2",
    title: "PHP with MySQL Bootcamp",
    issuer: "Udemy",
    year: 2025,
    credentialUrl: "https://www.udemy.com/certificate/UC-49ad4014-351f-4964-842e-5effb2914c9c/",
    iconType: "php"
  },
  {
    id: "ach-3",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/bb2d64b5-5ef2-49e5-b7d7-27519a8a3855/linked_in_profile",
    iconType: "cyber"
  },
  {
    id: "ach-4",
    title: "Networking Technician Career Path",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/51d2b45e-3e55-4386-bb94-a18f6017a912/linked_in_profile",
    iconType: "network"
  },
  {
    id: "ach-5",
    title: "Networking Basics Certification",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/e359aef0-0a27-4c79-a61b-f3d584ee5a8a/linked_in_profile",
    iconType: "basics"
  },
  {
    id: "ach-6",
    title: "Network Addressing & Troubleshooting",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/58586576-f8f1-4582-80ba-6eeb87813dde/linked_in_profile",
    iconType: "addressing"
  },
  {
    id: "ach-7",
    title: "Networking Devices & Initial Config",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/2be3b3c1-ef26-4fff-9058-641fb9a3280b/linked_in_profile",
    iconType: "devices"
  },
  {
    id: "ach-8",
    title: "Network Support & Security Basics",
    issuer: "Cisco Network Academy",
    year: 2025,
    credentialUrl: "https://www.credly.com/badges/70bad2b7-0dfa-4120-a361-c8060361da08/linked_in_profile",
    iconType: "support"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML5 & CSS3", icon: "htmlcss" },
      { name: "Responsive UI/UX", icon: "responsive" }
    ]
  },
  {
    title: "Backend & Systems",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "PHP", icon: "php" },
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "C# / .NET", icon: "csharp" },
      { name: "RESTful APIs", icon: "api" }
    ]
  },
  {
    title: "Databases & DevOps",
    skills: [
      { name: "MySQL / PostgreSQL", icon: "sql" },
      { name: "Supabase", icon: "supabase" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Docker", icon: "docker" },
      { name: "Git & Version Control", icon: "git" },
      { name: "AWS & Cloud Host", icon: "aws" }
    ]
  },
  {
    title: "Networking & IT Infrastructure",
    skills: [
      { name: "Cisco Routing & Switching", icon: "cisco" },
      { name: "Active Directory & Windows Server", icon: "server" },
      { name: "Linux Server Administration", icon: "linux" },
      { name: "Network Troubleshooting & Wireshark", icon: "troubleshoot" },
      { name: "System Security & Firewalls", icon: "security" },
      { name: "Technical Support Operations", icon: "support" }
    ]
  }
];
