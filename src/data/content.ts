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
  ],
  certifications: [
    { title: 'NPTEL — The Joy of Computing Using Python', status: 'earned' as const },
    { title: 'NPTEL — Information Security 5: Secure System Engineering', status: 'earned' as const },
    { title: 'CCNA — Course Completion', status: 'earned' as const },
    { title: 'LinkedIn Branding Workshop', status: 'earned' as const },
    { title: 'CompTIA Security+ — Exam scheduled January 2027', status: 'in-progress' as const },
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
