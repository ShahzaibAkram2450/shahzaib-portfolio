/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, Education, SkillGroup, Certification } from "./types";

export const BIO = {
  name: "Shahzaib Muhammad Akram",
  title: "Software Engineer",
  subtitle: "i'm shahzaib. i write the code that connects things — from full-stack web & mobile apps to real-time drone telemetry and highly resilient cloud architectures.",
  bullets: [
    "building production-ready mobile and web applications with bulletproof state management",
    "architecting high-availability infrastructure on AWS with decoupled secure network topologies",
    "engineering low-latency remote communication layers integrating MAVLink protocols & WebRTC video streams"
  ],
  longerVersion: "I am a final-year Software Engineering student at FAST-NUCES, graduating in June 2026, with a strong focus on full-stack development, cloud infrastructure, DevOps, and AI-powered systems. I enjoy building scalable applications that combine modern web technologies with real-world engineering challenges, ranging from cloud-native platforms to autonomous drone systems.",
  contact: {
    phone: "+92 319 2209880",
    email: "shahzaibakram819@gmail.com",
    github: "https://github.com/ShahzaibAkram2450",
    linkedin: "https://www.linkedin.com/in/shahzaib-muhammad-akram-522829305/",
    location: "Rawalpindi, Pakistan"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "fyp-drone",
    title: "FYP: Cloud-Connected Drone-as-a-Service",
    tagline: "Platform enabling Beyond Visual Line of Sight (BVLOS) drone operations using MQTT & WebRTC",
    period: "2026",
    tech: ["Python", "React.js", "AWS", "OpenCV", "MAVLink", "MQTT", "WebRTC"],
    bullets: [
      "Engineered end-to-end software platform enabling Beyond Visual Line of Sight (BVLOS) drone operations using MQTT and Python for low-latency telemetry streaming.",
      "Developed custom Ground Control Station (GCS) processing real-time telemetry via MAVLink and integrated WebRTC for live video streaming with sub-second latency.",
      "Implemented automated waypoint navigation for autonomous flight mapping and integrated computer vision algorithms for real-time solar panel defect inspection."
    ]
  },
  {
    id: "scalable-web",
    title: "Highly Available, Scalable Web Application",
    tagline: "Student records management system deployed across multiple AWS Availability Zones",
    period: "2026",
    tech: ["AWS", "EC2", "RDS", "Auto Scaling", "Load Balancing", "VPC", "Secrets Manager"],
    bullets: [
      "Architected and deployed highly available student records management system on AWS using EC2, RDS, Application Load Balancer, and Auto Scaling groups.",
      "Implemented security best practices including multi-AZ subnet isolation, private database layers, AWS Secrets Manager credentials, and custom IAM Roles.",
      "Configured predictive scaling policies with simulated ApacheBench load testing ensuring uninterrupted service for thousands of concurrent users."
    ]
  },
  {
    id: "secure-e2ee",
    title: "Secure E2EE Communication System",
    tagline: "Encrypted messaging and file sharing incorporating hybrid cryptography and customized keys",
    period: "2025",
    tech: ["Node.js", "Express", "Socket.io", "Cryptography", "AES/RSA", "Diffie-Hellman"],
    bullets: [
      "Built an end-to-end encrypted messaging and file sharing system implementing hybrid cryptography protocols.",
      "Designed custom key exchange mechanisms using asymmetric and symmetric key pairs, ensuring perfect forward secrecy.",
      "Implemented defense-in-depth measures protecting active web sockets against spoofing and playback exploits."
    ]
  },
  {
    id: "freefuel",
    title: "FreeFuel System",
    tagline: "Solar energy solution manager featuring granular role-based access controls",
    period: "2024",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    bullets: [
      "Created dynamic web application for managing solar energy solutions with role-based access control for buyers, sellers, and administrators.",
      "Implemented secure JWT authentication, RESTful routing, and efficient database query aggregation inside a MERN stack."
    ]
  },
  {
    id: "contapp",
    title: "ContApp Mobile Product",
    tagline: "Full-stack contact and simple payment platform deployed securely",
    period: "2025",
    tech: ["React Native", "MongoDB", "Firebase Auth", "Express.js", "Payment Gateways"],
    bullets: [
      "Built and optimized full-stack mobile application featuring seamless integration with Firebase OAuth, MongoDB storage, and live payment processing engines."
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "aartec",
    role: "Full Stack Software Developer",
    company: "Aartec",
    location: "Remote",
    period: "Aug. 2025 – Oct. 2025",
    type: "Remote",
    bullets: [
      "Developed production-ready mobile applications using React Native (Expo) hooked into a MongoDB backend and continuous integration channel.",
      "Implemented Firebase Authentication security layers and integrated payment processing APIs for clean user onboarding.",
      "Configured robust build environments for generating and deploying secure Android APK bundles."
    ]
  },
  {
    id: "nexium",
    role: "Web Development Intern",
    company: "Nexium",
    location: "Remote",
    period: "July 2025 – Sept. 2025",
    type: "Remote",
    bullets: [
      "Completed intensive AI-focused web development program building real-world applications using Next.js, Tailwind CSS, and Supabase.",
      "Deployed multiple full-stack setups onto Vercel, fine-tuning database indexes and API endpoints.",
      "Developed an automated blog summarization tool incorporating Urdu translation APIs and server storage integrations."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    school: "FAST National University of Computer and Emerging Sciences",
    degree: "Bachelor of Science in Software Engineering",
    location: "Islamabad, Pakistan",
    period: "Aug. 2022 – Jun. 2026"
  },
  {
    school: "Punjab College of Information Technology",
    degree: "Pre-Engineering",
    location: "Pakistan",
    period: "2020 – 2022"
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C#", "SQL"]
  },
  {
    category: "Frontend Stack",
    items: ["React.js", "Next.js", "React Native", "Expo", "Tailwind CSS", "ShadCN UI"]
  },
  {
    category: "Backend & Storage",
    items: ["Node.js", "Express.js", "RESTful APIs", "MongoDB", "MySQL", "Supabase", "Firebase"]
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "Jenkins", "AWS (EC2, VPC, ALB, Auto Scaling)", "Git", "GitHub", "Vercel", "CI/CD"]
  },
  {
    category: "Other Protocols & Domains",
    items: ["MERN Stack", "MAVLink", "MQTT", "WebRTC", "End-to-End Encryption", "Agile/Scrum", "Computer Vision"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-aws",
    name: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "Amazon Web Services",
    period: "2026"
  },
  {
    id: "cert-csharp",
    name: "Dive into the Essence of C#",
    issuer: "Microsoft Learn Student Ambassadors (MLSA)",
    period: "June 2024"
  }
];

// Deep-dive sections mapping out the "Inside the Build" experience, inspired by "Inside IntraSec"
export const CASE_STUDY = {
  title: "Inside the Drone GCS: designing cloud-connected, low-latency drone control",
  subtitle: "How I processed high-frequency MAVLink telemetry and sub-second HD video streams from 100+ km away.",
  slides: [
    {
      id: "problem",
      tag: "01. The Problem",
      heading: "The Cellular Telemetry Conundrum",
      paragraphs: [
        "Traditional drone setups rely on 2.4GHz radio systems requiring local line-of-sight. For Drone-as-a-Service (DaaS) to scale, control must go cellular, allowing an operator in Islamabad to safely guide a drone flying over farmlands 100 km away.",
        "But cellular networks fluctuate. Sledgehammering heavy TCP packages is suicide for real-time flight telemetry. We faced severe buffering: a 3-second network freeze could result in a high-speed drone drifting 50 meters off-course before an operator's command arrives."
      ]
    },
    {
      id: "architecture",
      tag: "02. Decoupled Routing",
      heading: "Decoupling Telemetry from Video",
      paragraphs: [
        "Our answer was raw separation of concerns. Instead of trying to tunnel video feeds and coordinate telemetry packets inside a single heavyweight pipeline, we built two entirely independent tunnels.",
        "Under this paradigm, drone positioning arrays (GPS, pitch, roll, yaw) bypass active API routes. They are packed as lightweight binary arrays and dispatched over lightweight UDP-based MQTT queues, while high-bandwidth live video is captured and routed in parallel via direct, peer-to-peer WebRTC packets."
      ]
    },
    {
      id: "telemetry",
      tag: "03. Packet Engine",
      heading: "MAVLink over Cellular-optimized MQTT",
      paragraphs: [
        "In our custom Ground Control Station (GCS), the drone transmits real-time MAVLink parameters. We compressed these payloads into compact protocol buffers before transmitting over low-latency MQTT brokers on AWS.",
        "By avoiding HTTP headers and optimizing client-side state hooks in React, we managed to process up to 30 positional updates per second, keeping visual drift on our telemetry dashboard under 20 milliseconds."
      ]
    },
    {
      id: "cv-stack",
      tag: "04. Computer Vision",
      heading: "On-the-Fly Defect Detection",
      paragraphs: [
        "An autonomous mapper needs to do more than fly; it must analyze. We set up an online Python loop running OpenCV. As high-definition video frames stream via WebRTC, they are sampled at 5Hz.",
        "Our custom vision algorithm utilizes local color-space thresholds and contour analysis. Whenever the drone sweeps over solar panel arrays, we flag anomalies (such as micro-cracks or heat hotspots), tag them with exact GPS coordinates from the telemetry stream, and save them to MongoDB."
      ]
    },
    {
      id: "reflection",
      tag: "05. Key Takeaways",
      heading: "What We Succeeded In & Future Directions",
      paragraphs: [
        "Through proper socket connection-pooling, direct serverless signaling, and lightweight frame sampling, we achieved a glass-to-screen latency of less than 320ms, making true remote visual flight a reality.",
        "Next, I plan to research edge-based neural networks (like YOLOv8-nano running directly on Raspberry Pi edge devices) to run real-time defect detection locally on the drone, saving cellular bandwidth entirely."
      ]
    }
  ]
};
