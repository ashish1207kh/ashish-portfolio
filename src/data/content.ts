export const CONTENT = {
  name: 'Ashish N',
  roles: [
    'Full-Stack Developer',
    'Cyber Security Analyst',
    'Network Security Engineer',
    'Digital Marketer',
  ],
  tagline: 'I build secure, fast web applications — and the systems that defend them.',
  about:
    'Final-year B.E. Computer Science & Engineering (Cyber Security) student at Prathyusha Engineering College, Chennai (Anna University) — CGPA 8.3/10, graduating 2027. Freelance full-stack developer and digital marketer (BrandMotive). Hands-on with network security, threat detection, SOC tooling and full-stack web apps. Based in Chennai. Languages: English, Tamil, Telugu.',
  stats: [
    { value: 8.3, label: 'CGPA', decimals: 1 },
    { value: 4, label: 'Internships & Trainings', decimals: 0 },
    { value: 3, label: 'XploitX Editions Led', decimals: 0 },
    { value: 4, suffix: '+', label: 'Hackathons', decimals: 0 },
  ],
  whatIDo: [
    'Secure web applications — React, Node.js, FastAPI, MySQL',
    'Threat detection & SOC tooling — MITRE ATT&CK, SOAR, Isolation Forest',
    'Network security — Routing, VLANs, ACLs, BGP, IDS/IPS',
  ],
  skills: [
    {
      category: 'Security',
      items: [
        'Threat Detection',
        'Incident Response',
        'Vulnerability Assessment',
        'Penetration Testing',
        'MITRE ATT&CK',
        'SOAR',
        'OSINT',
        'Phishing Analysis',
      ],
    },
    {
      category: 'Network',
      items: [
        'TCP/IP',
        'Routing & Switching',
        'VLANs',
        'STP',
        'ACLs',
        'BGP',
        'Firewall & IDS/IPS',
        'Cisco Packet Tracer',
      ],
    },
    {
      category: 'Tools',
      items: [
        'Nmap',
        'Wireshark',
        'Snort',
        'Burp Suite',
        'Gobuster',
        'Hydra',
        'John the Ripper',
        'Hashcat',
        'OpenSSL',
        'Shodan',
        'Linux',
      ],
    },
    {
      category: 'Development',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'Python',
        'FastAPI',
        'PHP',
        'REST APIs',
        'WebSockets',
        'MySQL',
        'Git',
      ],
    },
    {
      category: 'AI & Marketing',
      items: [
        'Isolation Forest',
        'LSTM',
        'Computer Vision',
        'Amazon Bedrock',
        'Branding',
        'Website Promotion',
        'Event Marketing',
        'Public Relations',
      ],
    },
  ],
  experience: [
    {
      role: 'Freelance Web Developer & Digital Marketer',
      company: 'BrandMotive',
      dates: '2025 – Present',
      bullets: [
        'Delivered a website for Laksha WCF Hospital, completing handover via a digital asset transfer agreement',
        'Building a 3-branch hospital website with online appointment booking, confirmation emails, payment gateway and WhatsApp reminders',
        'Branding, deployment and online promotion for clients',
      ],
    },
    {
      role: 'Cyber Security Analyst Intern',
      company: 'Secure Worldz',
      dates: 'Jul 2026 – Aug 2026',
      bullets: [
        'Built BGP Healer — REST APIs, WebSocket dashboard and ExaBGP route injection for automated BGP fault remediation',
      ],
    },
    {
      role: 'IT Intern (In-plant Training)',
      company: 'Airports Authority of India, Chennai Airport',
      dates: 'Aug 2026',
      bullets: [
        'Studied a redundant enterprise network — dual-ISP WAN, HA firewalls, VLANs, STP, ACLs, IDS/IPS',
        'Learned VMware virtualization, RAID, enterprise backup and data-centre operations; authored a 47-page technical report',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'CODEBIND Technologies, Chennai',
      dates: 'Jul 2024',
      bullets: [
        'Built an online shopping website with real-time data integration and responsive UI',
      ],
    },
    {
      role: 'Overall Coordinator',
      company: 'XploitX-2026 — National Technical Symposium',
      dates: '2026',
      bullets: [
        'Led end-to-end planning, team delegation, logistics, and multi-track technical event execution for XploitX-2026',
        'Architected and deployed the official symposium web application and spearheaded digital outreach campaigns',
      ],
    },
    {
      role: 'Overall Cultural Coordinator',
      company: 'Pravrithi 2K25 & 2K26 — Flagship Annual Festival',
      dates: '2025 & 2026',
      bullets: [
        "Orchestrated the institution's flagship annual festival for two consecutive editions, steering volunteer teams and main-stage operations",
        'Recognized by college executive management for crisis management under high-density crowd conditions',
      ],
    },
  ],
  projects: [
    {
      number: '01',
      title: 'SentinelGrid-SOC',
      pitch: 'AI-driven cyber resilience for critical infrastructure.',
      bullets: [
        'Detection & correlation engine: Isolation Forest + LSTM anomaly detection mapped to MITRE ATT&CK',
        'SOAR orchestration API powering automated incident response from a React SOC dashboard',
      ],
      tags: ['Python', 'FastAPI', 'React', 'Isolation Forest', 'LSTM', 'MITRE ATT&CK'],
      github: '#', // TODO: Add GitHub URL
      live: '#', // TODO: Add Live URL
    },
    {
      number: '02',
      title: 'BGP Self-Healing System',
      pitch: 'Autonomous detection and remediation of BGP faults (Cognizant Technoverse).',
      bullets: [
        'Multi-agent workflow: monitoring → root cause analysis → remediation → verification',
        'LSTM prediction + LLM reasoning (Amazon Bedrock), ExaBGP route injection, live WebSocket dashboard',
      ],
      tags: ['Python', 'LSTM', 'Amazon Bedrock', 'ExaBGP', 'WebSocket'],
      github: '#', // TODO: Add GitHub URL
      live: '#', // TODO: Add Live URL
    },
    {
      number: '03',
      title: 'Organ Procurement & Transplant System',
      pitch: 'Secure full-stack platform for organ donation workflows.',
      bullets: [
        'Five-factor donor–recipient matching engine and digital consent workflow',
        'JWT auth, bcrypt hashing, role-based access control and audit logging',
      ],
      tags: ['React', 'Vite', 'Node.js', 'Express', 'MySQL', 'JWT'],
      github: '#', // TODO: Add GitHub URL
      live: '#', // TODO: Add Live URL
    },
    {
      number: '04',
      title: 'XploitX Event Platform',
      pitch: 'Websites for 3 editions of a national cybersecurity symposium and 24-hour CTF.',
      bullets: [
        'Online registration and event pages for CTF, network defence, digital forensics and workshops',
        'Branding and digital marketing campaigns, including BreachPoint — a 14-topic live awareness demo',
      ],
      tags: ['Web Development', 'Branding', 'Digital Marketing'],
      github: '#', // TODO: Add GitHub URL
      live: '#', // TODO: Add Live URL
    },
    {
      number: '05',
      title: 'Python Security Toolkit',
      pitch: 'Everyday security utilities.',
      bullets: [
        'Email Risk Analyser with phishing indicators and risk scoring; Nmap/port scanner',
        'File encryption utility and password strength checker',
      ],
      tags: ['Python', 'Nmap', 'Cryptography'],
      github: '#', // TODO: Add GitHub URL
      live: '#', // TODO: Add Live URL
    },
    {
      number: '06',
      title: 'Myoelectric Prosthesis Hand',
      pitch: 'Cost-efficient 3D-printed myoelectric prosthetic hand (Smart India Hackathon).',
      bullets: [
        'Real-time EMG muscular impulse signal processing with microsecond actuation',
        'Embedded C++ hardware-software integration and prototype validation',
      ],
      tags: ['Embedded Systems', 'IoT', 'C++', 'Prosthetics'],
      github: 'https://github.com/ashish1207kh/Myoelectric-Prosthesis-Hand',
      live: '#',
    },
    {
      number: '07',
      title: 'Smart Vision Quality Control',
      pitch: 'Automated conveyor product defect detection (Flipkart GRID 6.0).',
      bullets: [
        'High-speed YOLOv8 edge vision models for defect & barcode authentication',
        'Led team, sprint planning, and technical architecture delivery',
      ],
      tags: ['Computer Vision', 'YOLOv8', 'Python', 'OpenCV'],
      github: 'https://github.com/ashish1207kh/Smart-Vision-Quality-Control',
      live: '#',
    },
    {
      number: '08',
      title: 'Blockchain Land Registry System',
      pitch: 'Tamper-proof distributed property ledger (CODEATHON).',
      bullets: [
        'ERC-721 smart contracts for immutable ownership transfer and verification',
        'React Web3 interface for transparent title auditing',
      ],
      tags: ['Solidity', 'Smart Contracts', 'Web3', 'React'],
      github: 'https://github.com/ashish1207kh/Blockchain-Land-Registry-System',
      live: '#',
    },
    {
      number: '09',
      title: 'NIDAR — Precision Agriculture Drone',
      pitch: 'Autonomous UAV platform for precision agriculture surveying.',
      bullets: [
        'Multispectral crop health sensors, proximity, and altitude telemetry',
        'Flight-controller hardware integration for autonomous field mapping',
      ],
      tags: ['Autonomous Drones', 'Pixhawk', 'Sensors', 'Robotics'],
      github: 'https://github.com/ashish1207kh/NIDAR-Agriculture-Drone',
      live: '#',
    },
    {
      number: '10',
      title: 'Smart Traffic Management System (STMS)',
      pitch: 'AI-driven dynamic signal orchestration using edge computer vision (SIH 2025).',
      bullets: [
        'Multi-camera vehicle density estimation with OpenVINO & YOLOv8',
        'Dynamic traffic signal timing to clear urban bottlenecks',
      ],
      tags: ['Computer Vision', 'Machine Learning', 'OpenVINO', 'YOLOv8'],
      github: 'https://github.com/ashish1207kh/Smart-Traffic-Management-System',
      live: '#',
    },
    {
      number: '11',
      title: 'Email-Risk-Analyser',
      pitch: 'Defensive forensic utility parsing RFC-5322 email headers for phishing.',
      bullets: [
        'Inspects SPF/DKIM/DMARC alignment and spoofed MTA routes',
        'Assigns automated phishing risk scores per analysed email',
      ],
      tags: ['Python', 'Phishing Detection', 'SPF / DKIM', 'Regex'],
      github: 'https://github.com/ashish1207kh/email-risk-analyser',
      live: '#',
    },
    {
      number: '12',
      title: "Ashish's Password Checker",
      pitch: 'High-speed credential entropy evaluation and breach dictionary utility.',
      bullets: [
        'Calculates mathematical Shannon entropy and detects pattern repetitions',
        'Flags weak credentials against known breach dictionaries',
      ],
      tags: ['Cryptography', 'Entropy Calculation', 'Python'],
      github: 'https://github.com/ashish1207kh/Ashish-s-Password-Checker',
      live: '#',
    },
    {
      number: '13',
      title: 'Network Scanning Toolkit',
      pitch: 'Automated Python-based Nmap reconnaissance and port-scanning utilities.',
      bullets: [
        'Host discovery, open-port detection, and service banner enumeration',
        'Streamlines network reconnaissance workflows',
      ],
      tags: ['Nmap', 'Port Scanning', 'Network Recon', 'Python'],
      github: 'https://github.com/ashish1207kh/port-scan',
      live: '#',
    },
    {
      number: '14',
      title: 'File Protection Utility',
      pitch: 'Cryptographic file encryption utility using AES-256 and PBKDF2.',
      bullets: [
        'AES-256 in CBC/GCM modes with salted PBKDF2 key derivation',
        'Access-control mechanisms restricting protected file decryption',
      ],
      tags: ['Cryptography', 'AES-256', 'PBKDF2', 'Endpoint Security'],
      github: 'https://github.com/ashish1207kh/File-Protection-Utility',
      live: '#',
    },
  ],
  certifications: [
    { title: 'NPTEL — The Joy of Computing Using Python', status: 'earned' as const, image: '/certificates/nptel_computing_using_python_2024.jpg' },
    { title: 'NPTEL — Information Security 5: Secure System Engineering', status: 'earned' as const, image: '/certificates/nptel_secure_systems_engineering_2025.jpg' },
    { title: 'CCNA — Course Completion', status: 'earned' as const, image: '/certificates/cyberheals_master_program_2025.jpg' },
    { title: 'LinkedIn Branding Workshop', status: 'earned' as const, image: '/certificates/juno_linkedin_branding_2024.jpg' },
    { title: 'CompTIA Security+ — Exam scheduled January 2027', status: 'in-progress' as const, image: '' },
    { title: 'Cognizant Technoverse Hackathon 2026', status: 'earned' as const, image: '/certificates/cognizant_technoverse_2026.jpg' },
    { title: 'IIT Madras PALS MInT-ATHON 2025', status: 'earned' as const, image: '/certificates/pals_mint_hackathon_2025.jpg' },
    { title: 'UmagineTN 2026 — ELCOT / Govt of Tamil Nadu', status: 'earned' as const, image: '/certificates/umagine_tn_2026.jpg' },
    { title: 'Cyber Security & Ethical Hacking Bootcamp — LetsUpgrade / NSDC', status: 'earned' as const, image: '/certificates/letsupgrade_security_bootcamp_2024.jpg' },
    { title: 'LetsUpgrade C++ Programming Bootcamp', status: 'earned' as const, image: '/certificates/letsupgrade_cpp_bootcamp_2024.jpg' },
    { title: 'CodeBind AI Workshop', status: 'earned' as const, image: '/certificates/codebind_ai_workshop_2024.jpg' },
    { title: 'ZICA Game Development Workshop', status: 'earned' as const, image: '/certificates/zica_game_development.jpg' },
    { title: 'Python Classes & Objects Session — Mercy Technologies', status: 'earned' as const, image: '/certificates/mercy_tech_python_classes_2024.jpg' },
    { title: 'Smart India Hackathon — Finalist', status: 'earned' as const, image: '/certificates/pec_ideathon_2025.jpg' },
  ],
  leadership: [
    'Overall Coordinator — XploitX (3 editions: national cybersecurity symposium + 24-hour CTF)',
    'Student Overall Coordinator — College cultural events (2 editions)',
    'Team Lead — Flipkart GRID 6.0',
    'Team Lead — CODEATHON',
    'Smart India Hackathon',
    'NIDAR National Drone Competition',
  ],
  contact: {
    email: 'ashishmails06@gmail.com',
    phone: '+91 81220 79494',
    location: 'Chennai, India',
    linkedin: 'https://www.linkedin.com/in/ashish-naveen',
    github: 'https://github.com/ashish1207kh',
  },
  resume: '/resume/ashish-n-resume.pdf',
};
