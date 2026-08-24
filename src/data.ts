/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, Education, SkillGroup, Certification } from "./types";

export const BIO = {
  name: "Shahzaib Muhammad Akram",
  title: "Software Engineer",
  subtitle: "i'm shahzaib. i build full-stack web and mobile systems, AI-driven automation pipelines, real-time voice and telemetry platforms, and resilient cloud architectures.",
  bullets: [
    "building production-ready full-stack applications with React, Next.js, Node.js, and React Native",
    "architecting AI voice agents and dispute automation workflows with OpenAI Realtime and Amazon Chime",
    "engineering low-latency remote communication layers integrating MAVLink protocols & WebRTC video streams"
  ],
  longerVersion: "I am a Software Engineering student at FAST-NUCES (2022–2026) with extensive experience across full-stack engineering, AI automation, cloud infrastructure, and real-time distributed systems. At Xandec, I engineered the MVM Portal automating NSA medical billing dispute workflows and built an AI outbound voice agent with OpenAI Realtime and Amazon Chime. Combined with mobile engineering at Aartec, web platforms at Nexium, and a Cloud-Connected Drone-as-a-Service (DaaS) platform, I specialize in shipping robust software that bridges intuitive interfaces with complex backends.",
  contact: {
    phone: "+92 319 2209880",
    email: "shahzaibakram819@gmail.com",
    github: "https://github.com/ShahzaibAkram2450",
    linkedin: "https://linkedin.com/in/shahzaibmakram",
    location: "Islamabad / Rawalpindi, Pakistan"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "nsa-portal",
    title: "No Surprises Act (NSA) Claims & IDR Portal",
    tagline: "Dispute workflow system with Gmail intake, OpenAI PDF claim extraction & DOCX brief generation",
    period: "2026",
    tech: ["MERN", "OpenAI", "Gmail OAuth", "Google Drive", "Microsoft Teams", "Node.js", "MongoDB"],
    bullets: [
      "Engineered a full-stack dispute workflow system that ingests NSA/IDR emails, extracts claim data with OpenAI, generates DOCX briefs, and surfaces past-due filing alerts with configurable email and Teams notifications.",
      "Split the backend into API and worker processes so background extraction and sync jobs run independently of the request API under live daily case volume.",
      "Integrated Gmail OAuth intake and Google Drive synchronization for seamless automated claim file archiving."
    ]
  },
  {
    id: "ai-call-agent",
    title: "AI Outbound Call Agent",
    tagline: "Outbound AI voice agent bridging PSTN calls with OpenAI Realtime for payment follow-ups",
    period: "2026",
    tech: ["React", "TypeScript", "Node.js", "OpenAI Realtime", "Amazon Chime", "AWS"],
    bullets: [
      "Built an outbound AI voice agent for post-determination payment follow-ups, bridging PSTN calls via Amazon Chime with OpenAI Realtime for live conversation, tool-driven case retrieval, and configurable call flows.",
      "Engineered real-time bidirectional audio streaming over WebSockets with dynamic case context injection directly from the dispute portal.",
      "Implemented automated fallback handling and call disposition logging for high-reliability enterprise outbound dialing."
    ]
  },
  {
    id: "fyp-drone",
    title: "FYP: Cloud-Connected Drone-as-a-Service (DaaS)",
    tagline: "BVLOS drone platform with custom GCS, integrating MQTT, WebRTC, and OpenCV for telemetry & inspection",
    period: "2026",
    tech: ["Python", "React", "AWS", "OpenCV", "MAVLink", "MQTT", "WebRTC"],
    bullets: [
      "Engineered a BVLOS drone platform with custom GCS, integrating MQTT, WebRTC, and OpenCV for real-time telemetry, video streaming, and autonomous inspection.",
      "Developed custom Ground Control Station (GCS) processing real-time telemetry via MAVLink and integrated WebRTC for live video streaming with sub-second latency.",
      "Implemented automated waypoint navigation for autonomous flight mapping and integrated computer vision algorithms for real-time solar panel defect inspection."
    ]
  },
  {
    id: "scalable-web",
    title: "AWS-Based Highly Available Web App",
    tagline: "Scalable student records system utilizing EC2, RDS, and Auto Scaling across Multiple AZs",
    period: "2026",
    tech: ["AWS", "EC2", "RDS", "Auto Scaling", "Load Balancing", "VPC", "IAM"],
    bullets: [
      "Architected a scalable student records system utilizing EC2, RDS, and Auto Scaling across Multiple AZs, implementing strict VPC isolation and IAM security.",
      "Implemented security best practices including multi-AZ subnet isolation, private database layers, AWS Secrets Manager credentials, and custom IAM Roles.",
      "Configured predictive scaling policies with simulated ApacheBench load testing ensuring uninterrupted service for thousands of concurrent users."
    ]
  },
  {
    id: "secure-e2ee",
    title: "Secure E2EE Communication System",
    tagline: "End-to-end encrypted messaging implementing hybrid cryptography & custom key exchange",
    period: "2025",
    tech: ["Node.js", "Cryptography", "Socket.IO", "AES-256", "RSA", "Diffie-Hellman"],
    bullets: [
      "Developed an end-to-end encrypted messaging system implementing hybrid cryptography, custom key exchange protocols, and robust attack defense mechanisms.",
      "Designed custom key exchange mechanisms using asymmetric and symmetric key pairs, ensuring perfect forward secrecy.",
      "Implemented defense-in-depth measures protecting active web sockets against spoofing and replay exploits."
    ]
  },
  {
    id: "contapp",
    title: "ContApp Mobile Application",
    tagline: "Full-stack mobile application featuring Firebase Authentication, payment processing & secure backend",
    period: "2025",
    tech: ["React Native", "MongoDB", "Firebase", "Express.js", "Payment Gateways"],
    bullets: [
      "Built a full-stack mobile application featuring Firebase Authentication, an integrated payment gateway, and secure backend infrastructure.",
      "Configured production Android APK builds with optimal cross-platform performance and responsive mobile UI."
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "xandec",
    role: "Full Stack Developer Intern",
    company: "Xandec",
    location: "Islamabad, Pakistan (Hybrid)",
    period: "Jun. 2026 – Present",
    type: "Hybrid",
    bullets: [
      "Built the MVM Portal (React, Node.js/Express, MongoDB) to automate NSA medical billing dispute workflows across Open Negotiation, IDR, and determinations—integrating Gmail intake, OpenAI PDF extraction, and Google Drive sync.",
      "Split the backend into API and worker processes so background extraction and sync jobs run independently of the request API under live daily case volume.",
      "Developed an AI outbound call agent (React, OpenAI Realtime, Amazon Chime) that dials payers for post-determination payment follow-ups, bridging PSTN audio with scripted flows and on-demand case retrieval from the portal."
    ]
  },
  {
    id: "aartec",
    role: "Full Stack Software Developer",
    company: "Aartec",
    location: "Remote",
    period: "Aug. 2025 – Oct. 2025",
    type: "Remote",
    bullets: [
      "Developed production-ready mobile application using React Native (Expo) with full-stack implementation including MongoDB backend and deployment pipeline.",
      "Implemented Firebase Authentication and integrated payment processing functionality for enhanced user experience.",
      "Generated and deployed Android APK builds, ensuring cross-platform compatibility and optimal performance."
    ]
  },
  {
    id: "nexium",
    role: "Web Development Intern",
    company: "Nexium",
    location: "Remote",
    period: "Jul. 2025 – Aug. 2025",
    type: "Remote",
    bullets: [
      "Completed intensive AI-focused web development program building real-world applications using Next.js, Tailwind CSS, and Supabase.",
      "Deployed multiple full-stack projects on Vercel, integrating MongoDB and modern cloud technologies.",
      "Developed blog summarization tool with Urdu translation capabilities and database integration."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    school: "FAST National University of Computer and Emerging Sciences",
    degree: "Bachelor of Science in Software Engineering",
    location: "Islamabad, Pakistan",
    period: "2022 – 2026"
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C#", "SQL"]
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "React Native", "Expo", "Tailwind CSS", "shadcn/ui"]
  },
  {
    category: "Backend & Storage",
    items: ["Node.js", "Express.js", "RESTful APIs", "MongoDB", "MySQL", "Supabase", "Firebase"]
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "Jenkins", "AWS (EC2, RDS, ALB, Auto Scaling, VPC, IAM)", "Git", "GitHub", "Vercel", "CI/CD"]
  },
  {
    category: "Other Technologies & Protocols",
    items: ["MERN Stack", "MAVLink", "MQTT", "WebRTC", "End-to-End Encryption", "Agile/Scrum", "Computer Vision", "OpenAI Realtime", "Amazon Chime"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-aws",
    name: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    period: "2026"
  },
  {
    id: "cert-csharp",
    name: "Dive into the Essence of C#",
    issuer: "Microsoft Learn Student Ambassadors (MLSA)",
    period: "2024"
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
