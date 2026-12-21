// index.js
// Skills & Services cards. Security items reflect Arnav's coursework,
// labs and CTF practice; development items reflect his projects.
export const servicesData = [
  {
    title: "Full-Stack Development",
    description:
      "Building complete web applications, from a responsive React front end to Node.js APIs and the database behind them, with authentication and access control done properly.",
    items: [
      { title: "Frontend", description: "(React, JavaScript, TypeScript, HTML, CSS/SCSS)" },
      { title: "Backend & REST APIs", description: "(Node.js, Express, JWT auth, role-based access)" },
      { title: "Databases", description: "(MongoDB, SQL)" },
    ],
  },
  {
    title: "Network Defense",
    description:
      "Protecting networks by design: controlling what can talk to what, watching the traffic that flows through, and hardening the machines at each end.",
    items: [
      { title: "Firewalls, NAT & Segmentation", description: "(pfSense, VLANs, perimeter design)" },
      { title: "Traffic & Log Analysis", description: "(Wireshark, IDS alerts, SIEM)" },
      { title: "Endpoint Hardening", description: "(Linux & Windows, access control, IAM)" },
    ],
  },
  {
    title: "Ethical Hacking & Forensics",
    description:
      "Finding weaknesses before someone else does, and working out what happened from the evidence when something goes wrong.",
    items: [
      { title: "Recon, Scanning & Web Testing", description: "(Nmap, Gobuster, SQL injection, API access control)" },
      { title: "Forensics & Incident Response", description: "(Autopsy, Sleuth Kit, Volatility)" },
      { title: "CTF Investigations", description: "(forensics, crypto, web, git history)" },
    ],
  },
  {
    title: "Mobile, Data & ML",
    description:
      "Taking ideas beyond the browser: cross-platform apps connected to hardware and the cloud, and machine learning models built into real applications.",
    items: [
      { title: "Mobile Apps", description: "(Flutter, Dart, Firebase)" },
      { title: "Machine Learning & NLP", description: "(Python, TensorFlow, Scikit-learn)" },
      { title: "IoT Integration", description: "(ESP32, sensor data, real-time alerts)" },
    ],
  },
];

// Projects come from Arnav's resumes (Dec 2026) and are placeholders while he
// keeps working on them: edit freely. Cover images in
// /assets/projects/*.svg are simple title cards: swap them for real
// screenshots when available. Set `href` to a repo or live demo.
export const projects = [
  {
    id: 1,
    name: "Online Voting System",
    description:
      "A voting app for multiple elections with JWT login, role-based access for voters and admins, and server-side checks that stop anyone voting twice.",
    href: "https://github.com/arnav-gitcoder/Online-Voting-System",
    image: "/assets/projects/voting.svg",
    bgImage: "/assets/backgrounds/poster.jpg",
    frameworks: [
      { id: 1, name: "Node.js" },
      { id: 2, name: "Express" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "JWT" },
    ],
  },
  {
    id: 2,
    name: "Network Security Home Lab",
    description:
      "A virtual enterprise-style network on pfSense with Kali Linux and Ubuntu machines: firewall rules, NAT, DHCP and segmented zones, with traffic captured and analysed in Wireshark while scanning and attacking from Kali.",
    href: "https://github.com/arnav-gitcoder/Virtual-Machine--Homelab",
    image: "/assets/projects/homelab.svg",
    bgImage: "/assets/backgrounds/map.jpg",
    frameworks: [
      { id: 1, name: "pfSense" },
      { id: 2, name: "VirtualBox" },
      { id: 3, name: "Kali Linux" },
      { id: 4, name: "Wireshark" },
      { id: 5, name: "Nmap" },
    ],
  },
  {
    id: 3,
    name: "AI Interview Prep Platform",
    role: "In progress",
    description:
      "Upload a resume, answer interview questions drawn from your own experience, and get a personalised feedback report generated with the Gemini API.",
    href: "", // TODO: add repo or live demo link
    image: "/assets/projects/interview-prep.svg",
    bgImage: "/assets/backgrounds/blanket.jpg",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Node.js" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "Gemini API" },
    ],
  },
  {
    id: 4,
    name: "StepSecure",
    role: "Team project · worked across app, hardware & documentation",
    description:
      "A wearable that monitors movement and flags fall risk early. An ESP32 with an MPU6050 sensor streams data through Firebase to a Flutter app, and a model trained on the SisFall dataset classifies activity as normal, pre-fall or fall. Built by a team of four without fixed roles.",
    href: "https://github.com/arnav-gitcoder/StepSecure",
    image: "/assets/projects/stepsecure.svg",
    bgImage: "/assets/backgrounds/curtains.jpg",
    frameworks: [
      { id: 1, name: "Flutter" },
      { id: 2, name: "Firebase" },
      { id: 3, name: "ESP32" },
      { id: 4, name: "MPU6050" },
      { id: 5, name: "Machine Learning" },
    ],
  },
  {
    id: 5,
    name: "Hate Speech Detection",
    description:
      "An NLP model that sorts tweets into hate, offensive or neither. A BiLSTM network is compared against Logistic Regression and XGBoost baselines, with a Gradio interface for live predictions.",
    href: "https://github.com/arnav-gitcoder/hate-speech-detection",
    image: "/assets/projects/hate-speech.svg",
    bgImage: "/assets/backgrounds/table.jpg",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "TensorFlow" },
      { id: 3, name: "Scikit-learn" },
      { id: 4, name: "XGBoost" },
    ],
  },
];

// Security coursework, shown under About.
export const coursework = [
  "Network Defence",
  "Ethical Hacking",
  "Computer Hacking & Forensic Investigation",
];

export const experience = [
  {
    name: "Capture The Flag competitions",
    detail: "Multiple CTFs, including the KPMG CTF hackathon: web, API access control, forensics and cryptography challenges.",
  },
];

export const certifications = [
  { name: "Ethical Hacking", issuer: "Cisco Networking Academy" },
  { name: "Network Defense", issuer: "Cisco Networking Academy" },
  { name: "Web Development", issuer: "Sheryians Coding School" },
];

export const contactInfo = {
  email: "asrivastava9_be23@thapar.edu",
  phone: "+91 99712 24366",
  phoneHref: "tel:+919971224366",
  location: "New Delhi, India",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/arnav-srivastava-tech" },
  { name: "GitHub", href: "https://github.com/arnav-gitcoder" },
  { name: "LeetCode", href: "https://leetcode.com/u/Z0r0nt0m/" },
];
