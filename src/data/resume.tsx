
import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Ankit Kushwaha",
  initials: "AK",
  url: "https://www.ankitkushwaha.dev", // Update with your domain
  location: "Sri City, Andhra Pradesh, India",
  locationLink: "https://www.google.com/maps/place/Sri+City",
  description:
    "Software Developer & AI/ML Specialist. Building real world scalable, efficient solutions with modern technologies.",
  summary:
    "Passionate Software Developer and AI enthusiast skilled in system design, backend optimization, and building scalable, high-performance applications. With 2+ years of experience, I’ve built reliable, scalable systems  including large data platforms, real-time workflows, distributed backends, and secure low-latency authentication. Strong problem-solving abilities demonstrated through 900+ DSA problems solved across multiple platforms including LeetCode, Codeforces, and CodeChef. Mentored 150+ students through IIT Kanpur’s Sathee program, helping them strengthen their problem-solving foundations.",
  avatarUrl: "/me.jpg", // Add your profile photo to public/me.jpeg
  education: [
    {
      school: "Indian Institute of Information Technology Sri City",
      degree: "Bachelor of Technology in Electronics and Communication Engineering",
      start: "2022",
      end: "2026",
      grade: "7.4/10.0",
      description: "Relevant coursework: Data Structures & Algorithms, System Design, Web Development, Database Management System, Operating System, Object Oriented Programming, AI/ML Fundamentals",
      href: "#",
      logoUrl: "/scit-logo.png" // Add your college logo
    }
  ],
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Python",
    "C++",
    "Docker",
    "AWS",
    "GCP",
    "Git",
    "WebRTC",
    "JWT",
    "RBAC",
    "TailwindCSS",
    "Redux",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "ankitk.works4@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Ankit-0803",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ankit-kushwaha-6347b7287/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "", // Update if you have X/Twitter
        icon: Icons.x,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:ankitk.works4@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://api.whatsapp.com/send?phone=8840282594",
        icon: Icons.whatsapp,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "MoonCure",
      href: "https://mooncure.com",
      location: "Remote",
      title: "Software Developer Intern",
      logoUrl: "/mooncure-logo.png", // Add company logo
      start: "May 2025",
      end: "Present",
      description:
        "Developed and optimized RESTful APIs using Next.js, Express.js, and MongoDB. Integrated Redis caching achieving 30% API response time improvement and 20% server load reduction. Implemented automated CI/CD pipelines using GitHub Actions. Optimized data pipelines to enhance user experience during browsing and checkout.",
    },
    {
      company: "ClinixSphere",
      href: "https://clinixsphere.com",
      location: "Remote",
      title: "Full Stack Developer Intern",
      logoUrl: "/logo.svg", // Add company logo
      start: "Dec 2024",
      end: "Feb 2025",
      description:
        "Built and optimized healthcare platform using React.js, Node.js, Express.js, and PostgreSQL. Implemented secure JWT authentication with RBAC (Role-Based Access Control). Improved backend performance through load-balanced architecture achieving 25% latency reduction. Developed core modules for scheduling, billing, and patient records with data integrity. Added real-time monitoring dashboards to boost system reliability.",
    },
    {
      company: "Prutor.ai",
      href: "https://prutor.ai",
      location: "Remote",
      title: "Education Mentor",
      logoUrl: "/sathee-logo.png", // Add company logo
      start: "Sep 2023",
      end: "Mar 2024",
      description:
        "Mentored 150+ students in IIT Kanpur's Sathee program, focusing on competitve exams like JEE/NEET.",
    },
  ],
  projects: [
    {
      title: "BachavSetu - Disaster Relief Platform",
      href: "https://github.com/Ankit-0803/BachavSetu",
      dates: "Sep 2024 - Dec 2024",
      active: true,
      description:
        "Technology-driven platform designed to improve emergency response efficiency. Integrates real-time incident reporting, resource management, and responder coordination to streamline disaster relief efforts. Features live geolocation tracking, volunteer coordination, and resource allocation optimization.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "Leaflet.js",
        "TailwindCSS",
        "JWT Auth",
      ],
      links: [
        {
          type: "Website",
          href: "https://bachav-setu.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ankit-0803/BachavSetu",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/bachavsetu.png", // Add project screenshot
    },
    {
      title: "Rent-a-Rover - Multi-Vendor Car Rental",
      href: "https://github.com/Ankit-0803/rent-a-rover",
      dates: "Oct 2024 - Dec 2024",
      active: true,
      description:
        "Seamless multi-vendor car rental booking platform with role-based dashboards. Features secure payments through integrated Razorpay, advanced search and filtering, vendor analytics, and Cloudinary media handling. Implements JWT authentication and comprehensive admin controls.",
      technologies: [
        "React",
        "Redux",
        "Node.js",
        "MongoDB",
        "Razorpay",
        "Cloudinary",
        "TailwindCSS",
        "JWT",
      ],
      links: [
        {
          type: "Website",
          href: "https://rent-a-rover-v1.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ankit-0803/rent-a-rover",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/rent-a-rover.png", // Add project screenshot
    },
    {
      title: "Connexus - Social Discovery Platform",
      href: "https://github.com/Ankit-0803/Connexus",
      dates: "Nov 2024 - Jan 2025",
      active: true,
      description:
        "Connect through secure, real-time communication. Features real-time voice & video calls via WebRTC, AES encryption for secure messaging, JWT-based authentication, RBAC, and SMTP email onboarding. Implements efficient data pipelines and responsive UI design.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "WebRTC",
        "AES Encryption",
        "JWT",
        "RBAC",
        "Socket.io",
      ],
      links: [
        {
          type: "Website",
          href: "https://connexus-jam1.vercel.app/login",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ankit-0803/Connexus",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/connexus.png", // Add project screenshot
    },
    {
      title: "SmartFleet - Real-time Fleet Monitoring",
      href: "https://github.com/Ankit-0803/SmartFleet",
      dates: "Jan 2025 - Mar 2025",
      active: true,
      description:
        "Real-time fleet monitoring system for tracking 100+ robots with live geolocation, predictive analytics, and comprehensive dashboards. Implements WebSocket for real-time data streaming, Leaflet.js for interactive maps, and advanced analytics using Scikit-learn.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "WebSocket",
        "Leaflet.js",
        "Python",
        "Scikit-learn",
        "PostgreSQL",
        "Redis",
      ],
      links: [
        {
          type: "Website",
          href: "https://smart-fleet-zeta.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ankit-0803/SmartFleet",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/smartfleet.png", // Add project screenshot
    },
    // {
    //   title: "AI Interview Bot with Speech Recognition",
    //   href: "https://github.com/Ankit-0803/interview-bot",
    //   dates: "Aug 2024 - Oct 2024",
    //   active: true,
    //   description:
    //     "AI-powered interview platform with speech-to-text capabilities and real-time feedback generation. Integrates advanced NLP models for interview analysis, performance metrics, and personalized recommendations. Features secure session management and comprehensive interview transcripts.",
    //   technologies: [
    //     "React",
    //     "Node.js",
    //     "Python",
    //     "TensorFlow",
    //     "Speech Recognition API",
    //     "NLP",
    //     "MongoDB",
    //     "WebRTC",
    //   ],
    //   links: [
    //     {
    //       type: "Source",
    //       href: "https://github.com/Ankit-0803/interview-bot",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "", // Add project screenshot if available
    // },
    // {
    //   title: "Backend Optimization & System Design",
    //   href: "https://github.com/Ankit-0803",
    //   dates: "Ongoing",
    //   active: true,
    //   description:
    //     "In-depth study and implementation of system design patterns, database optimization, caching strategies, and microservices architecture. Achieved 30% improvement in API response times and 25% latency reduction across production systems through load balancing and intelligent caching.",
    //   technologies: [
    //     "Node.js",
    //     "Express.js",
    //     "PostgreSQL",
    //     "MongoDB",
    //     "Redis",
    //     "Docker",
    //     "Kubernetes",
    //     "AWS",
    //     "System Design",
    //   ],
    //   links: [
    //     {
    //       type: "GitHub",
    //       href: "https://github.com/Ankit-0803",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "",
    // },
  ],

  // Additional sections for achievements
  achievements: [
    {
      title: "CodeChef 4-Star Rating",
      description: "Maximum Rating: 1943 with Global Rank 5 in CodeChef Starters 159",
      date: "2024",
    },
    {
      title: "700+ DSA Problems Solved",
      description: "Across Codeforces, LeetCode, and CodeChef platforms",
      date: "2024",
    },
    {
      title: "Google Cloud Skill Badges",
      description: "17 skill badges including GenAI, ML Ops, and GCP Fundamentals",
      date: "2024",
    },
    {
      title: "Mentor - Sathee Program (IIT Kanpur)",
      description: "Selected by Government of India Initiative, mentored 150+ students",
      date: "2024",
    },
    {
      title: "Cisco OpenH264 Contributor",
      description: "Active contributor to open-source video codec project",
      date: "2024",
    },
  ],
} as const;
