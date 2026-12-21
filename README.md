# Arnav Srivastava

**Full-stack developer with a strong focus on security.** I build web and mobile applications end to end, and I care about keeping them secure: from authentication and access control in the code to defending and investigating the networks they run on.

🌐 **Portfolio:** _add the live link here once it's deployed_
📧 **Email:** [asrivastava9_be23@thapar.edu](mailto:asrivastava9_be23@thapar.edu)
📞 **Phone:** +91 99712 24366
💼 **LinkedIn:** [linkedin.com/in/arnav-srivastava-tech](https://www.linkedin.com/in/arnav-srivastava-tech)
🐙 **GitHub:** [github.com/arnav-gitcoder](https://github.com/arnav-gitcoder)
🧩 **LeetCode:** [leetcode.com/u/Z0r0nt0m](https://leetcode.com/u/Z0r0nt0m/)
📍 New Delhi, India

---

## What I do

- **Full-stack development:** React front ends, Node.js and Express REST APIs, MongoDB and SQL databases, with JWT authentication and role-based access control.
- **Mobile apps:** cross-platform apps in Flutter, connected to Firebase and to hardware.
- **Network defense:** firewalls, NAT and network segmentation on pfSense, traffic and log analysis with Wireshark, and endpoint hardening.
- **Ethical hacking & forensics:** reconnaissance, scanning and web/API testing, plus digital forensics and incident response, practised through coursework, labs and CTFs.
- **Applied machine learning:** NLP and sensor-data models built into real applications.

## Open to

Roles in **software / full-stack development** and **cybersecurity**: application security, security consulting, network security, SOC and threat hunting, and backend engineering.

---

## Skills

| Area | Technologies |
|---|---|
| Languages | JavaScript, TypeScript, Python, C++, Dart |
| Frontend | React, HTML, CSS / SCSS |
| Backend | Node.js, Express.js, REST APIs, JWT |
| Databases | MongoDB, SQL / MySQL |
| Mobile | Flutter, Firebase |
| Security & networking | Kali Linux, Wireshark, Nmap, pfSense, Gobuster, CyberChef, VirtualBox, TCP/IP, DNS, firewalls & NAT |
| ML | TensorFlow, Scikit-learn, XGBoost |
| Tools | Git / GitHub, Postman, Linux CLI |

---

## Projects

### Online Voting System · [repo](https://github.com/arnav-gitcoder/Online-Voting-System)
`Node.js` `Express` `MongoDB` `JWT`
A voting app for multiple elections, with JWT login, role-based access for voters and admins, server-side checks that stop anyone voting twice, and 10+ REST API endpoints.

### Network Security Home Lab · [repo](https://github.com/arnav-gitcoder/Virtual-Machine--Homelab)
`pfSense` `VirtualBox` `Kali Linux` `Ubuntu` `Wireshark` `Nmap`
A virtual enterprise-style network with firewall rules, NAT, DHCP and segmented zones. Traffic is captured and analysed in Wireshark while scanning and attacking from Kali.

### AI Interview Prep Platform · _in progress_
`React` `Node.js` `Express` `MongoDB` `Gemini API`
Upload a resume, answer interview questions based on your own experience, and get a personalised feedback report generated with the Gemini API.

### StepSecure · [repo](https://github.com/arnav-gitcoder/StepSecure)
`Flutter` `Firebase` `ESP32` `MPU6050` `Machine Learning`
A wearable that monitors movement and flags fall risk early. An ESP32 with an MPU6050 sensor streams data through Firebase to a Flutter app, and a model trained on the SisFall dataset classifies activity as normal, pre-fall or fall.
**My role:** a team project of four without fixed roles. I worked across the Flutter app, the hardware, and the documentation and reports.

### Hate Speech Detection · [repo](https://github.com/arnav-gitcoder/hate-speech-detection)
`Python` `TensorFlow` `Scikit-learn` `XGBoost`
An NLP model that sorts tweets into hate, offensive or neither. A BiLSTM network is compared against Logistic Regression and XGBoost baselines, with a Gradio interface for live predictions.

---

## Security training & experience

- **Coursework:** Network Defence; Ethical Hacking; Computer Hacking & Forensic Investigation. Topics included perimeter security and firewalls, identity and access management, cryptography, endpoint hardening, reconnaissance, scanning and enumeration, vulnerability analysis, SQL injection, wireless, mobile and IoT security, and disk, memory and network forensics (Autopsy, Sleuth Kit, Volatility, SIEM).
- **Capture The Flag:** multiple CTFs, including the **KPMG CTF hackathon**, covering web security, API access control, forensics and cryptography challenges.

## Certifications

- Ethical Hacking: Cisco Networking Academy
- Network Defense: Cisco Networking Academy
- Web Development: Sheryians Coding School

---

## About this repository

This repo is the source of my portfolio website.

**Built with:** React 19, Vite, Tailwind CSS, GSAP, Lenis smooth scrolling and React Three Fiber (3D planet).

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build in dist/
```

Most of the site's text (skills, projects, certifications, contact details) lives in `src/constants/index.js`. The site is deployed on Vercel and redeploys automatically on every push to `main`.
