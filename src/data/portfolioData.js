import karanHero from '../assets/pdf/karan-hero.png';
import karanHalftone from '../assets/pdf/karan-halftone.png';
import handLeft from '../assets/pdf/hand-left.png';
import handRight from '../assets/pdf/hand-right.png';
import toolFigma from '../assets/pdf/tool-figma.png';
import toolCapcut from '../assets/pdf/tool-capcut.png';
import toolDavinci from '../assets/pdf/tool-davinci.png';
import mascotByeBye from '../assets/pdf/mascot-byebye.png';

import adLayla from '../assets/pdf/ad-layla.png';
import adDrapedRay from '../assets/pdf/ad-draped-ray.png';
import adBlackRiva from '../assets/pdf/ad-black-riva.png';

import edSushant from '../assets/pdf/ed-sushant.png';
import edMadhubani from '../assets/pdf/ed-madhubani.png';
import edMandar from '../assets/pdf/ed-mandar.png';
import edWoman from '../assets/pdf/ed-woman.png';

import rawSaffron from '../assets/figma/raw_saffron.jpg';
import rawIvory from '../assets/figma/raw_ivory.jpg';
import rawKohl from '../assets/figma/raw_kohl.jpg';
import rawZaika from '../assets/figma/raw_zaika.jpg';
import rawKashi from '../assets/figma/raw_kashi.jpg';
import rawGentleman from '../assets/figma/raw_gentleman.jpg';
import rawPhulkari from '../assets/figma/raw_phulkari.jpg';
import rawCinema from '../assets/figma/raw_cinema.jpg';
import rawAmritsar from '../assets/figma/raw_amritsar.jpg';
import rawDavinci from '../assets/figma/raw_davinci.jpg';

export const ASSETS = {
  karanHero,
  karanHalftone,
  handLeft,
  handRight,
  toolFigma,
  toolCapcut,
  toolDavinci,
  mascotByeBye,
  rawAmritsar,
  rawDavinci,
};

export const PROFILE = {
  name: 'Karan Kumar',
  role: 'Creative & Content | Photography | Video Editing | Design',
  location: 'Amritsar, India',
  phone: '+91 6280186396',
  email: 'gmax5551@gmail.com',
  portfolioBio:
    "I'm a B.Com graduate with a creative mindset and a passion for content, photography, design, and video editing. I enjoy turning ideas into engaging visual content and have experience handling projects from concept to final execution. I'm also interested in the business side of creativity, which helps me approach projects with both a creative and practical perspective.",
  quote: "DESIGN ISN'T JUST WHAT YOU WEAR— IT'S HOW YOU EXPRESS YOURSELF.",
  resumeSummary:
    'Motivated B.Com student with a strong creative portfolio spanning video editing, photography, UI design, and social media content. Experienced in end-to-end content production — from concept and shoot to editing and publishing. Looking for an internship where I can apply my creative and communication skills to real-world projects and contribute meaningfully to a growing team.',
  closingNote:
    "THANK YOU FOR TAKING THE TIME TO EXPLORE MY WORK. EVERY PROJECT IS AN OPPORTUNITY TO LEARN, CREATE, AND TURN AN IDEA INTO SOMETHING MEANINGFUL. I'M ALWAYS OPEN TO NEW IDEAS, COLLABORATIONS, AND OPPORTUNITIES TO CREATE SOMETHING WORTH REMEMBERING.",
};

export const TOOLS_I_KNOW = [
  { id: 'canva', name: 'Canva', role: 'Graphics & Social', type: 'canva-svg' },
  { id: 'figma', name: 'Figma', role: 'UI Design & Creatives', icon: toolFigma },
  { id: 'capcut', name: 'CapCut', role: 'Reels & Fast Cuts', icon: toolCapcut },
  { id: 'davinci', name: 'DaVinci Resolve', role: 'Color & Cinema Edit', icon: toolDavinci },
];

export const WHAT_I_CAN_DO = [
  { title: 'Video Editing', note: 'Reels, Shorts & kinetic pacing' },
  { title: 'Post Designing', note: 'Scroll-stopping carousels & drops' },
  { title: 'Content Creation', note: 'Concept → Shoot → Edit → Publish' },
  { title: 'Social Media Management', note: 'Campaign calendars & visual identity' },
  { title: 'Ad Creatives', note: 'Fashion, lifestyle & D2C brand campaigns' },
];

export const ALL_SKILLS = [
  { label: 'Video Editing (Reels & Short-Form)', group: 'Motion', color: '#D63A3A' },
  { label: 'Figma (UI Design & Creatives)', group: 'Design', color: '#5E8883' },
  { label: 'Photography & Aesthetic Composition', group: 'Visual', color: '#220B0B' },
  { label: 'Canva (Graphics & Social Media)', group: 'Design', color: '#2958D9' },
  { label: 'Content Creation (Instagram, Shorts)', group: 'Content', color: '#D63A3A' },
  { label: 'Social Media Management', group: 'Strategy', color: '#5E8883' },
  { label: 'Creative Copywriting & Captions', group: 'Story', color: '#9E1F28' },
  { label: 'Microsoft Excel & Data Entry', group: 'Business', color: '#220B0B' },
  { label: 'Communication & Team Coordination', group: 'Lead', color: '#5E8883' },
  { label: 'Problem Solving', group: 'Mindset', color: '#D63A3A' },
];

export const TIMELINE_FLOOR_ASCENDING = [
  {
    id: 'edu-bcom',
    period: '2023 – 2026',
    title: 'Bachelor of Commerce (B.Com)',
    org: 'Guru Nanak Dev University (GNDU), Amritsar',
    stickerKind: 'bcom',
    bullets: [
      'Blending commercial strategy with creative execution across digital campaigns.',
      'Relevant coursework: Financial Management, Business Operations, Costing & Accounting, Indian Stock Market.',
    ],
  },
  {
    id: 'exp-ca-intern',
    period: 'Internship',
    title: 'CA Intern',
    org: 'CA Sunil Suri & Associates',
    stickerKind: 'ca',
    bullets: [
      'Assisted with preparation and maintenance of accounting records and financial documentation.',
      'Supported the team in GST and income-tax related work, including compilation and verification of client information.',
      'Helped organize and verify supporting documents for audit and compliance assignments.',
      'Gained practical exposure to Tally, Excel, accounting procedures, and professional client documentation.',
    ],
  },
  {
    id: 'exp-gndu',
    period: '2023 – 2026',
    title: 'Social Media Co-Head',
    org: 'College Department, GNDU',
    stickerKind: 'gndu',
    bullets: [
      "Co-led the department's social media team managing content planning, design, and scheduling.",
      'Created visually consistent posts and stories for college events and announcements.',
      'Developed teamwork, communication, and coordination skills through collaborative campaigns.',
    ],
  },
  {
    id: 'exp-freelance',
    period: 'Ongoing',
    title: 'Content Creator & Visual Designer',
    org: 'Independent / Freelance',
    stickerKind: 'reels',
    bullets: [
      'Create and edit short-form videos for Instagram Reels and YouTube Shorts with strong visual aesthetics.',
      'Design creatives, banners, and promotional graphics using Canva and Figma.',
      'Handle full content pipeline: concept development, photography/video shoot, editing, and posting.',
      'Build and maintain a consistent visual identity across social media profiles.',
    ],
  },
];

export const AD_CREATIVES = [
  {
    id: 'layla',
    brand: 'Echo Studio',
    title: 'LAYLA',
    subtitle: 'Set · Designed for Movement',
    image: adLayla,
    kind: 'raster',
  },
  {
    id: 'saffron-veil',
    brand: 'Echo Studio',
    title: 'SAFFRON VEIL',
    subtitle: 'Dress · Designed to Flow',
    image: rawSaffron,
    kind: 'split',
    leftBg: '#EFEBE4',
    copyLabel: 'DRESS',
    copyNote: 'DESIGNED TO FLOW\nAUTUMN DROP',
  },
  {
    id: 'draped-ray',
    brand: 'Echo Studio',
    title: 'DRAPED RAY',
    subtitle: 'Dress · Drape in Motion',
    image: adDrapedRay,
    kind: 'raster',
  },
  {
    id: 'ivory-pleat',
    brand: 'Echo Studio',
    title: 'IVORY PLEAT',
    subtitle: 'Midi Silhouette · Linen Edit',
    image: rawIvory,
    kind: 'split',
    leftBg: '#E9EDE6',
    copyLabel: 'MIDI SILHOUETTE',
    copyNote: 'SILENCE IN MOTION\nLINEN EDIT',
  },
  {
    id: 'black-riva',
    brand: 'Echo Studio',
    title: 'BLACK RIVA',
    subtitle: 'Co-ord Set · Easy Form / Quiet Impact',
    image: adBlackRiva,
    kind: 'raster',
  },
  {
    id: 'kohl-oversized',
    brand: 'Kala Street',
    title: 'KOHL OVERSIZED',
    subtitle: 'Utility Co-ord · Heavy Cotton / Zero Noise',
    image: rawKohl,
    kind: 'cobalt',
  },
  {
    id: 'zaika-brew',
    brand: 'Zaika Roasters',
    title: 'MASALA COLD BREW',
    subtitle: 'D2C Campaign · Spiced for Late Night Edits',
    image: rawZaika,
    kind: 'd2c',
  },
];

export const EDITORIAL_PIECES = [
  {
    id: 'sushant',
    title: 'Sushant Singh Rajput',
    category: 'Cinema Tribute Poster',
    image: edSushant,
    kind: 'raster',
    tilt: -2.2,
  },
  {
    id: 'kashi-silk',
    title: 'KASHI — Gold In Every Weft',
    category: 'Heritage Silk Editorial',
    image: rawKashi,
    kind: 'kashi',
    tilt: 2,
  },
  {
    id: 'woman',
    title: 'WOMAN — Vol. 12',
    category: 'Magazine Cover Design',
    image: edWoman,
    kind: 'raster',
    tilt: -1.5,
  },
  {
    id: 'gentleman',
    title: 'GENTLEMAN — Vol. 14',
    category: 'Magazine Cover Design',
    image: rawGentleman,
    kind: 'gentleman',
    tilt: 2.3,
  },
  {
    id: 'mandar',
    title: 'MANदार — What We Weave',
    category: 'Indian Silk Campaign',
    image: edMandar,
    kind: 'raster',
    tilt: -2,
  },
  {
    id: 'phulkari',
    title: 'PHULKARI — Punjab In Threads',
    category: 'Folk Heritage Editorial',
    image: rawPhulkari,
    kind: 'phulkari',
    tilt: 1.7,
  },
  {
    id: 'madhubani',
    title: 'MADHUBANI — Heritage Lives On',
    category: 'Folk Art Editorial',
    image: edMadhubani,
    kind: 'raster',
    tilt: -2.4,
  },
  {
    id: 'golden-frame',
    title: 'THE GOLDEN FRAME',
    category: 'Monochrome Cinema Tribute',
    image: rawCinema,
    kind: 'cinema',
    tilt: 1.8,
  },
];

export const CHAPTERS = [
  { id: 'hero', label: 'Cover', arrow: '↓' },
  { id: 'about', label: 'About', arrow: '↘' },
  { id: 'tools', label: 'Tools & Skills', arrow: '→' },
  { id: 'journey', label: 'Journey', arrow: '↑' },
  { id: 'ads', label: 'Ad Creatives', arrow: '←' },
  { id: 'editorials', label: 'Editorials', arrow: '↗' },
  { id: 'social', label: 'Reels & Social', arrow: '⇄' },
  { id: 'finale', label: 'Bye Bye', arrow: '↓' },
];
