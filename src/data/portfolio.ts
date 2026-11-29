import portraitAsset from "@/assets/rajibhai-portrait-studio.png.asset.json";
import mediswiftImg from "@/assets/project-mediswift.png";
import smartopdImg from "@/assets/project-smartopd.png";
import anganwadiImg from "@/assets/project-anganwadi.png";

export const PROFILE = {
  name: "RAJIBHAI DUBEY",
  displayName: "Rajibhai Dubey",
  shortBrand: "RAJIBHAI",
  headline: "Aspiring Software Developer | Android Application Developer | Tech Enthusiast",
  institution: "Government College of Engineering, Nagpur (GCOEN)",
  degree: "B.Tech – Computer Science and Engineering",
  academicYear: "Second Year",
  location: "Nagpur, Maharashtra, India",
  email: "rajidubey73@gmail.com",
  phone: "+91 9699476949",
  phoneHref: "tel:+919699476949",
  portraitUrl: portraitAsset.url,
  socials: {
    linkedin: "https://www.linkedin.com/in/rajibhai-dubey/",
    github: "https://github.com/rajibhaidubey",
    instagram: "https://www.instagram.com/rajidubey05/",
  },
  intro:
    "Passionate B.Tech Computer Science and Engineering student at GCOEN Nagpur, focused on software engineering, Android application development, and turning practical ideas into clean, reliable solutions.",
  typingRoles: [
    "Software Developer",
    "Java Programmer",
    "Android App Developer",
    "Problem Solver",
    "Technology Enthusiast",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I am a Second Year B.Tech Computer Science and Engineering student at Government College of Engineering, Nagpur (GCOEN) with a strong drive for software development, mobile application engineering, and structured problem-solving.",
  "Through hands-on practice with Java, C, C++, XML, data structures and algorithms, Git, GitHub, and Android Studio — along with two months of industrial training in Mobile Application Development at Mountreach Solution Pvt. Ltd. — I enjoy building practical applications that solve everyday challenges.",
  "Beyond writing code, I bring strong management, communication, teamwork, and analytical thinking to every project, guided by continuous learning and curiosity for emerging technologies.",
] as const;

export const JOURNEY_TIMELINE = [
  {
    period: "Current · Second Year",
    title: "B.Tech in Computer Science & Engineering",
    org: "Government College of Engineering, Nagpur (GCOEN)",
    summary:
      "Deepening core foundations in programming, data structures, software engineering, and collaborative project building.",
  },
  {
    period: "3 June 2025 · 2 Months",
    title: "Industrial Training – Mobile Application Development",
    org: "Mountreach Solution Pvt. Ltd.",
    summary:
      "Gained hands-on industry exposure designing and developing Android mobile applications using structured development workflows.",
  },
  {
    period: "Ongoing Exploration",
    title: "Project Building & Tech Exploration",
    org: "Independent & Academic Projects",
    summary:
      "Building socially impactful applications including MediSwift, SmartOPD, and Anganwadi Connect while exploring ethical hacking fundamentals.",
  },
] as const;

export const SKILL_GROUPS = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages and problem-solving foundations for software and mobile logic",
    featured: false,
    items: ["Java", "C", "C++", "XML", "DSA"],
  },
  {
    id: "tools",
    title: "Development Tools",
    subtitle: "Daily environment for Android builds and version control",
    featured: true,
    items: ["Android Studio", "Git", "GitHub"],
  },
  {
    id: "professional",
    title: "Professional Skills",
    subtitle: "Collaboration and execution strengths beyond the codebase",
    featured: false,
    items: ["Problem Solving", "Management", "Communication Skills"],
  },
] as const;

export const EXPERIENCE_ITEM = {
  organization: "Mountreach Solution Pvt. Ltd.",
  role: "Industrial Training in Mobile Application Development",
  startDate: "3 June 2025",
  duration: "2 Months",
  domain: "Mobile Application Development",
  highlights: [
    "Completed focused 2-month industrial training dedicated to mobile application development workflows.",
    "Applied Android Studio, Java fundamentals, and Git/GitHub practices in an industry-guided environment.",
    "Bridged classroom computer science concepts with real-world software planning, teamwork, and delivery.",
  ],
} as const;

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  image: string;
  overview: string;
  problemSolved: string;
  technologies: string[];
  repoUrl: string;
  repoLabel: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "mediswift",
    name: "MediSwift",
    category: "Medical Support · Android",
    image: mediswiftImg,
    overview:
      "A medical support application designed to provide rapid emergency services and assistance to users when urgent help is needed.",
    problemSolved:
      "Reduces friction during medical emergencies by giving users a direct mobile interface to access emergency medical support quickly.",
    technologies: ["Android Studio", "GitHub (Public Repo)"],
    repoUrl: "https://github.com/rajibhaidubey/mediswift",
    repoLabel: "View GitHub Repository",
    isPlaceholder: false,
  },
  {
    id: "smartopd",
    name: "SmartOPD",
    category: "Healthcare · Outpatient System",
    image: smartopdImg,
    overview:
      "SmartOPD project showcase. Replace this editable placeholder with your verified SmartOPD overview once the repository is public.",
    problemSolved:
      "Editable placeholder — add the specific outpatient department challenge and workflow solved by SmartOPD.",
    technologies: ["Editable Tech Stack Placeholder"],
    repoUrl: "https://github.com/rajibhaidubey",
    repoLabel: "View GitHub Profile",
    isPlaceholder: true,
    placeholderNote:
      "Repository not yet public on GitHub — details are kept as editable placeholders without fabricated features.",
  },
  {
    id: "anganwadi-connect",
    name: "Anganwadi Connect",
    category: "Community · Mobile Initiative",
    image: anganwadiImg,
    overview:
      "Anganwadi Connect project showcase. Replace this editable placeholder with your verified project overview and key modules.",
    problemSolved:
      "Editable placeholder — describe the community or Anganwadi coordination problem addressed by this application.",
    technologies: ["Editable Tech Stack Placeholder"],
    repoUrl: "https://github.com/rajibhaidubey",
    repoLabel: "View GitHub Profile",
    isPlaceholder: true,
    placeholderNote:
      "Repository not yet public on GitHub — details are kept as editable placeholders without fabricated features.",
  },
];

export const ACHIEVEMENT_PLACEHOLDERS = [
  {
    type: "Hackathon Participation",
    title: "Add Verified Hackathon Entry",
    organization: "Reference: LinkedIn Profile",
    date: "Editable Date",
    description:
      "Editable placeholder for hackathon participation details from Rajibhai Dubey's LinkedIn profile.",
  },
  {
    type: "Certification",
    title: "Add Verified Technical Certification",
    organization: "Reference: LinkedIn Profile",
    date: "Editable Date",
    description:
      "Editable placeholder for verified certifications and training credentials listed on LinkedIn.",
  },
  {
    type: "Workshop & Technical Achievement",
    title: "Add Verified Workshop or Award",
    organization: "Reference: LinkedIn Profile",
    date: "Editable Date",
    description:
      "Editable placeholder for workshops, technical events, and professional accomplishments from LinkedIn.",
  },
] as const;

export const SERVICES = [
  {
    id: "android",
    title: "Android Application Development",
    description:
      "Building functional, responsive Android apps in Android Studio with clean navigation and practical user flows.",
  },
  {
    id: "java",
    title: "Java Programming",
    description:
      "Writing structured, object-oriented Java solutions for academic, algorithmic, and mobile application projects.",
  },
  {
    id: "c-prog",
    title: "C Programming",
    description:
      "Developing foundational C programs with a focus on logic clarity, memory awareness, and algorithmic thinking.",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description:
      "Turning practical problem statements into mobile-first application prototypes shaped by industrial training.",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description:
      "Breaking complex requirements into clear, manageable technical steps through analytical reasoning.",
  },
  {
    id: "software",
    title: "Basic Software Development",
    description:
      "Collaborating on clean software modules using Git and GitHub version control for maintainable delivery.",
  },
  {
    id: "ethical-hacking",
    title: "Ethical Hacking – Learning & Exploration",
    description:
      "Actively exploring cybersecurity fundamentals, ethical hacking concepts, and secure coding awareness.",
  },
] as const;

export const PERSONAL_INTERESTS = [
  {
    id: "singing",
    title: "Singing & Music",
    detail: "Expressing creativity and unwinding through vocals and melody.",
  },
  {
    id: "instruments",
    title: "Playing Musical Instruments",
    detail: "Exploring rhythm, chords, and hands-on musical expression.",
  },
  {
    id: "jamming",
    title: "Jamming",
    detail: "Collaborative music sessions that spark energy and connection.",
  },
  {
    id: "travelling",
    title: "Travelling & Exploring",
    detail: "Discovering new places, perspectives, and cultures along the way.",
  },
  {
    id: "badminton",
    title: "Badminton",
    detail: "Staying sharp, agile, and energized on the court.",
  },
  {
    id: "reading",
    title: "Reading Books",
    detail: "Expanding mindset and curiosity through continuous reading.",
  },
  {
    id: "cyber",
    title: "Ethical Hacking Enthusiasm",
    detail: "Curiously exploring how systems work and how to keep them resilient.",
  },
] as const;