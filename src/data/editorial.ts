import { CONTENT } from './content';

export const sections = {
  projects: [
    'Project archive',
    'Explore Ashish N’s work in full-stack development, cybersecurity, network automation, computer vision, robotics and embedded systems.',
  ],
  arsenal: [
    'Technical skills',
    'Explore the development, network engineering and cybersecurity tools Ashish N uses to build web apps and investigate security incidents.',
  ],
  missions: [
    'Experience and leadership',
    'Read about Ashish N’s freelance development, cybersecurity and IT internships, and work leading XploitX and campus events in Chennai.',
  ],
  credentials: [
    'Certifications and training',
    'Browse Ashish N’s training in secure systems, Python and networking, alongside hackathons, workshops and current studies.',
  ],
  gallery: [
    'Event photography',
    'A photo journal of talks, student teams, technical workshops and campus events at Prathyusha Engineering College and beyond.',
  ],
  contact: [
    'Contact Ashish N',
    'Contact Ashish N in Chennai about full-stack development, cybersecurity roles, network engineering and project collaborations.',
  ],
} as const;
export type Section = keyof typeof sections;

export type Project = (typeof CONTENT.projects)[number];
export const featured = [0, 1, 3];
export const commentary = [
  [
    'Cybersecurity',
    'SentinelGrid brings anomaly detection and incident response into one dashboard. Analysts can follow a signal from its first detection to a response workflow.',
    'I combined two anomaly detection models and mapped their findings to MITRE ATT&CK techniques. A FastAPI service connects the React dashboard to automated response workflows.',
  ],
  [
    'Networks',
    'A routing failure can make a healthy service unreachable. This project monitors BGP routes, looks for the cause of a fault and checks whether a repair worked.',
    'I split detection, diagnosis, remediation and verification into separate stages. A WebSocket connection keeps the dashboard in sync with the state of a route.',
  ],
  [
    'Web',
    'This application guides organ donation teams through matching and consent. Each role has different permissions, and the system records activity for review.',
    'I connected a five-factor matching process to digital consent records. The React interface talks to an Express API backed by MySQL.',
  ],
  [
    'Web',
    'XploitX brings students together for cybersecurity workshops and a 24-hour capture-the-flag competition. I built the event pages and registration flow.',
    'I carried the event identity from outreach campaigns through registration. Each track has its own information, from network defence to digital forensics.',
  ],
  [
    'Cybersecurity',
    'A collection of small Python tools for reviewing suspicious mail, checking password quality, protecting files and inspecting a network.',
    'I separated the utilities so each one can be used independently. The mail tool turns authentication checks and other indicators into a risk score.',
  ],
  [
    'Hardware',
    'Our Smart India Hackathon project explored how to make a prosthetic hand more affordable with 3D printing and muscle sensors.',
    'We connected electromyography signals to an embedded controller. The prototype let us check how the physical hand responded to changes in muscle activity.',
  ],
  [
    'AI & vision',
    'For Flipkart GRID 6.0, our team built a system that looks for defects in products moving along a conveyor.',
    'I led the team and planned the technical architecture. A vision model running at the edge checks products and barcodes as they move past the camera.',
  ],
  [
    'Web',
    'This CODEATHON project pairs a property ledger with a web interface for reviewing ownership and tracing changes to a title.',
    'We represented property records using ERC-721 contracts. The React frontend lets a viewer follow transfers without having to read contract data directly.',
  ],
  [
    'Hardware',
    'Our NIDAR drone project combines crop observations with flight data to survey agricultural fields.',
    'We connected multispectral, proximity and altitude sensors with a Pixhawk flight controller to support autonomous field mapping.',
  ],
  [
    'AI & vision',
    'A traffic signal can stay green for an empty lane while a queue grows next to it. Our Smart India Hackathon project adjusts timing to observed traffic.',
    'We used multiple camera feeds to estimate vehicle density at the edge and use those estimates to adjust signal timing.',
  ],
  [
    'Cybersecurity',
    'This Python utility helps a reviewer examine suspicious email by bringing sender authentication and routing clues together in one report.',
    'The analyser reads message headers, checks authentication alignment and combines indicators into a risk score for review.',
  ],
  [
    'Cybersecurity',
    'A password can be long and still follow a predictable pattern. This Python utility gives feedback on repeated characters and common choices.',
    'The checker combines an entropy estimate with pattern checks and flags entries found in a dictionary of compromised passwords.',
  ],
  [
    'Networks',
    'A Python toolkit for keeping track of devices and services on a network during an authorized inventory review.',
    'I grouped the inventory checks in one place to make service information easier to review.',
  ],
  [
    'Cybersecurity',
    'This utility protects local files using a password and keeps the file encryption workflow in one Python application.',
    'The utility derives a key from a password and salt, and uses AES to encrypt files.',
  ],
] as const;
export function story(project: Project) {
  const row = commentary[Number(project.number) - 1];
  if (row) {
    const [category, summary, approach] = row;
    return { category, summary, approach };
  }
  return {
    category: project.tags[0] || 'Security',
    summary: project.pitch,
    approach: project.bullets.join(' '),
  };
}
export const galleryCaptions = [
  'Speaking at Prathyusha Engineering College',
  'A team photo on the auditorium stage',
  'Students at a campus exhibition',
  'Visiting the PALS event',
  'A talk in the college auditorium',
  'At the PALS lectern',
  'On stage at the annual festival',
  'A presentation from the PEC podium',
  'Backstage with the student team',
  'A group photo under the festival lights',
  'The full stage crew',
  'A welcome address for visiting guests',
  'Presenting in a seminar hall',
  'A live discussion with a participant',
  'Walking through a student project',
  'Receiving an award on stage',
  'A tabletop demonstration for the panel',
  'Students and guests after a college event',
  'The campus organising team',
  'A workshop group in the seminar hall',
  'A student address at PEC',
  'The full group outside the college',
  'With classmates after an event',
  'A festival photo with friends',
  'On campus with the team',
  'A visit to a technology centre',
  'An evening with the team',
  'A hands-on exhibition session',
  'Presenting a project on stage',
];
export const photoOrder = [
  1, 17, 16, 10, 5, 4, 22, 8, 15, 11, 3, 6, 7, 9, 12, 13, 14, 18, 19, 20, 21, 23, 24, 25, 26, 27,
  28, 29, 2,
];
