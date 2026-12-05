export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  numericId: string;
  title: string;
  format: string;
  status: 'IN PROGRESS' | 'COMING SOON';
  statusColor: string;
  synopsis: string;
  tagline: string;
  specs: string[];
  image: string;
  fallbackGradient: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  technicalHighlights: string[];
  deliverables: string[];
  icon: string;
}

export interface Operative {
  id: string;
  codeNumber: string;
  name: string;
  codename: string;
  status: 'ON SET' | 'PERFORMING' | 'WRITING' | 'DIRECTING' | 'EDITING';
  statusColor: string;
  designation: string;
  skills: string[];
  bio: string;
  portrait: string;
  department: 'Leadership' | 'Performance' | 'Writing' | 'Direction' | 'Production';
  credits: string[];
  quote: string;
  tools: string[];
  contactSubject: string;
  callSign?: string;
  callTime?: string;
  currentSlate?: string;
  lensCalibration?: string;
  collaborationPartner?: string;
}

export interface GalleryItem {
  id: string;
  number: string;
  title: string;
  category: 'Behind The Scenes' | 'Projects' | 'Events' | 'Commercial Shoots' | 'Photography' | 'Video Frames';
  url: string;
  aspectRatio: string;
  description: string;
  cameraInfo: string;
}

export const STUDIO_INFO = {
  name: 'MT Production',
  shortName: 'MT.',
  tagline: 'Stories Beyond Imagination',
  foundingYear: '2024',
  experience: '3+ Years',
  completedProjects: '15+ Projects',
  happyClients: '150+ Clients',
  awardsWon: '0',
  primaryEmail: 'warriorsonu2@gmail.com',
  instagramHandle: '@mtproductionofficial',
  instagramUrl: 'https://www.instagram.com/mtproductionofficial/',
  domain: 'https://mtproductionofficial.github.io/web',
};

export const MILESTONES: Milestone[] = [
  {
    year: '2022',
    title: 'Studio Inception',
    description: 'The founding of MT Production with a vision for cinematic excellence.',
  },
  {
    year: '2023',
    title: 'First Major Commercial',
    description: 'Completed our first high-end commercial campaign for a global brand.',
  },
  {
    year: '2024',
    title: 'Feature Film Production',
    description: 'Started production on our most ambitious project to date.',
  },
];

export const PHILOSOPHY = {
  leadStatement: 'We are a visionary production house dedicated to telling stories that matter.',
  coreNarrative:
    'From breathtaking feature films to cutting-edge commercial campaigns, MT Production merges artistic vision with technical excellence. Our award-winning team of directors, cinematographers, and visual effects artists push the boundaries of visual storytelling to create unforgettable cinematic experiences.',
  quote: 'EVERY FRAME MUST TELL A STORY',
  subtext:
    "We believe that true cinematic excellence is found at the intersection of unbridled creativity and technical precision. We don't just shoot footage; we capture emotion, atmosphere, and truth.",
};

export const PROJECTS: Project[] = [
  {
    id: 'warriors',
    numericId: '#1',
    title: 'WARRIORS',
    format: 'Feature Series',
    status: 'IN PROGRESS',
    statusColor: '#FFD700',
    synopsis:
      'An ambitious cinematic feature series currently under development by MT Production, focused on immersive storytelling, compelling characters, and high-quality production.',
    tagline: 'Honor forged in battle, destiny written in fire.',
    specs: ['Arri Alexa Mini LF', 'Cooke Anamorphic', '4K Master Theatrical Scope'],
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80',
    fallbackGradient: 'from-amber-950 via-zinc-950 to-black',
  },
  {
    id: 'sharp-dart',
    numericId: '#2',
    title: 'SHARP DART',
    format: 'Documentary',
    status: 'IN PROGRESS',
    statusColor: '#FFD700',
    synopsis:
      'A documentary project exploring real stories through cinematic visuals, authentic narratives, and meaningful perspectives.',
    tagline: 'Precision observation of the untold human condition.',
    specs: ['RED V-Raptor 8K', 'Angenieux EZ Zooms', 'On-Location Sound Mastering'],
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    fallbackGradient: 'from-blue-950 via-zinc-950 to-black',
  },
  {
    id: 'one-vision',
    numericId: '#3',
    title: 'ONE VISION',
    format: 'Commercial',
    status: 'COMING SOON',
    statusColor: '#3B82F6',
    synopsis:
      'A commercial production showcasing powerful visual storytelling, modern branding, and creative direction.',
    tagline: 'High-concept architectural luxury in continuous motion.',
    specs: ['Sony FX9', 'Zeiss Supreme Primes', 'Multi-Aspect 16:9 & 9:16 Deliverables'],
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
    fallbackGradient: 'from-red-950 via-zinc-950 to-black',
  },
  {
    id: 'silent-goodbye',
    numericId: '#4',
    title: 'SILENT GOODBYE',
    format: 'Short Film',
    status: 'COMING SOON',
    statusColor: '#3B82F6',
    synopsis:
      'A heartfelt short film centered on emotion, relationships, and unforgettable storytelling through cinematic filmmaking.',
    tagline: 'Words left unspoken echo the loudest in the dark.',
    specs: ['Arri Alexa Mini LF', 'Zeiss Primes', 'Dolby Atmos Master'],
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=1200&q=80',
    fallbackGradient: 'from-emerald-950 via-zinc-950 to-black',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'feature-films',
    number: '01',
    title: 'Feature Films',
    description:
      'Full-scale cinematic production from script development to final master, delivering theatrical quality.',
    technicalHighlights: ['Theatrical 4K master', 'Multi-act narrative structure', 'Script supervision'],
    deliverables: ['DCP Theatrical Master', 'Full Orchestral Stems', 'International M&E Tracks'],
    icon: 'Film',
  },
  {
    id: 'commercials',
    number: '02',
    title: 'Commercials',
    description:
      'High-end advertising content that elevates brands through compelling visual narratives.',
    technicalHighlights: ['Brand positioning', 'Broadcast cutdowns', 'Social deliverables (9:16 & 16:9)'],
    deliverables: ['Broadcast Master ProRes 4444', 'Social Vertical Cuts', 'Color-matched Still Campaign'],
    icon: 'Tv',
  },
  {
    id: 'documentaries',
    number: '03',
    title: 'Documentaries',
    description:
      'Authentic storytelling that captures real-world subjects with cinematic aesthetic and depth.',
    technicalHighlights: ['On-location journalism', 'Cinematic run-and-gun rigs', 'Deep character studies'],
    deliverables: ['Festival Submission Cut', 'Archival Metadata Bundle', 'Multi-language Subtitles'],
    icon: 'Compass',
  },
  {
    id: 'vfx',
    number: '04',
    title: 'Visual Effects (VFX)',
    description:
      'Industry-leading CGI, compositing, and visual effects that bring the impossible to life.',
    technicalHighlights: ['Advanced compositing', 'Green screen keying', 'Particle simulations & 3D tracking'],
    deliverables: ['ACES Color Managed EXR Sequences', 'Photoreal CGI Assets', 'Clean Plate Removal'],
    icon: 'Sparkles',
  },
  {
    id: 'post-production',
    number: '05',
    title: 'Post-Production',
    description:
      'Masterful editing, sound design, and color grading in our state-of-the-art facilities.',
    technicalHighlights: ['DaVinci Resolve color grading', '5.1 / Dolby sound mastering', 'Offline/online edit suites'],
    deliverables: ['Dolby Vision HDR Grade', 'Pro Tools 5.1/7.1 Surround Mix', 'Final Edit Master'],
    icon: 'SlidersHorizontal',
  },
  {
    id: 'cinematography',
    number: '06',
    title: 'Cinematography',
    description:
      'Award-winning camera work utilizing the latest Arri and RED digital cinema systems.',
    technicalHighlights: ['Arri Alexa & RED digital cinema bodies', 'Anamorphic & cinema prime lens packages'],
    deliverables: ['RAW Footage Ingest & Dual Checksums', 'Custom Show LUTs', 'Camera Rigging Packages'],
    icon: 'Camera',
  },
];

export const GEAR_AND_WORKFLOW = {
  cameraSystems: 'Arri Alexa Mini LF, RED V-Raptor 8K VV, Sony Cinema Line FX9/FX6',
  opticsAndGlass: 'Cooke Anamorphic/i Full Frame Plus, Zeiss Supreme Primes, Angenieux EZ Zooms',
  lightingAndGrip: 'Aputure Electro Storm, ARRI SkyPanels, Astera Titan Tubes, Ronin 2 3-Axis Stabilizer Rigs',
  editorialAndSound: 'Apple Silicon M-Series Editing Suites, DaVinci Resolve Studio Advanced Color Panels, Pro Tools HDX',
};

export const OPERATIVES: Operative[] = [
  {
    id: 'sonu',
    codeNumber: 'OPERATIVE 01',
    name: 'Sonu',
    codename: 'MT',
    status: 'ON SET',
    statusColor: '#FFD700',
    designation: 'Founder & Owner',
    department: 'Leadership',
    skills: ['Creative Direction', 'Executive Production', 'Leadership', 'Strategy'],
    bio: "The visionary leader behind MT Production, responsible for leading the company, shaping its creative direction, overseeing projects from concept to completion, and ensuring every production reflects the studio's commitment to cinematic excellence.",
    portrait: './images/sonu.jpg',
    credits: ['WARRIORS (Executive Producer)', 'ONE VISION (Studio Head)', 'SILENT GOODBYE (Creative Supervisor)'],
    quote: 'Every frame must tell an undeniable story, or it does not make the final cut.',
    tools: ['ARRI Alexa Mini LF', 'Production Architecture', 'DCP Mastering Suite'],
    contactSubject: 'Production Inquiries & Executive Collaboration',
  },
  {
    id: 'sneha',
    codeNumber: 'OPERATIVE 02',
    name: 'Sneha',
    codename: 'DARK QUEEN',
    status: 'PERFORMING',
    statusColor: '#A855F7',
    designation: 'Female Lead',
    department: 'Performance',
    skills: ['Acting', 'Screen Presence', 'Emotional Depth', 'Character Design'],
    bio: 'The lead female performer of MT Production, bringing emotion, depth, and screen presence to every story while representing the creative identity of the studio.',
    portrait: './images/sneha.jpg',
    credits: ['WARRIORS (Lead Role)', 'ONE VISION (Key Cast)', 'MT Studio Monograph 2024'],
    quote: 'Emotion cuts deeper than spoken dialogue. The lens captures what the eyes cannot hide.',
    tools: ['Method Acting Rig', 'Character Blueprinting', 'Voice & Screen Presence Staging'],
    contactSubject: 'Casting & Lead Performance Inquiries',
  },
  {
    id: 'shivansh',
    codeNumber: 'OPERATIVE 03',
    name: 'Shivansh',
    codename: 'SHIVA',
    status: 'WRITING',
    statusColor: '#3B82F6',
    designation: 'Writing Lead',
    department: 'Writing',
    skills: ['Screenwriting', 'Story Development', 'Dialogue', 'World Building'],
    bio: 'Responsible for story development, screenplay writing, dialogue creation, script supervision, and transforming ideas into compelling narratives that connect with audiences.',
    portrait: './images/shivansh.jpg',
    credits: ['WARRIORS (Original Screenplay)', 'SHARP DART (Narrative Architecture)', 'SILENT GOODBYE (Co-Writer)'],
    quote: 'The screenplay is the architecture of imagination. Without structural truth, cinematography is just empty light.',
    tools: ['Final Draft 13', 'Story Arc Architecture', 'Script Supervision Slate'],
    contactSubject: 'Screenplay & Narrative Commissioning',
  },
  {
    id: 'rohan',
    codeNumber: 'OPERATIVE 04',
    name: 'Rohan',
    codename: 'RONNY',
    status: 'DIRECTING',
    statusColor: '#E50914',
    designation: 'Lead of Direction',
    department: 'Direction',
    skills: ['Directing', 'Shot Composition', 'Actor Guidance', 'Visual Storytelling'],
    bio: 'Leads the direction of all productions, transforming scripts into cinematic visuals through creative storytelling, shot composition, actor guidance, and production planning.',
    portrait: './images/rohan.jpg',
    credits: ['SHARP DART (Lead Director)', 'WARRIORS (Principal Direction)', 'Commercial Campaign 2024'],
    quote: 'Directing is the choreography of time, light, and human tension.',
    tools: ['RED V-Raptor 8K VV', 'Cooke Anamorphic Glass', 'Director Viewfinder Matrix'],
    contactSubject: 'Directorial Attachment & Commercial Staging',
  },
  {
    id: 'priya',
    codeNumber: 'OPERATIVE 05',
    name: 'Priya',
    codename: 'PIHU',
    status: 'EDITING',
    statusColor: '#10B981',
    designation: 'Pre & Post Production Manager',
    department: 'Production',
    skills: ['Workflow Management', 'Logistics', 'Coordination', 'Post-Production'],
    bio: 'Coordinates the complete production workflow, managing schedules, logistics, editing coordination, post-production delivery, and ensuring smooth execution from planning to final release.',
    portrait: './images/priya.jpg',
    credits: ['ONE VISION (Post Supervisor)', 'WARRIORS (Editorial Pipeline Manager)', 'SHARP DART (Master Delivery Coordinator)'],
    quote: 'Precision in post-production is where the rhythm of the story is forged.',
    tools: ['DaVinci Resolve Studio', 'Pro Tools Surround Pipeline', 'ACES Color Managed Ingest'],
    contactSubject: 'Post-Production Supervision & Schedule Coordination',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Behind The Scenes',
  'Projects',
  'Events',
  'Commercial Shoots',
  'Photography',
  'Video Frames',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    number: '01',
    title: 'Director at Viewfinder',
    category: 'Behind The Scenes',
    url: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'Director examining live anamorphic feed on Arri Alexa monitor during principal photography.',
    cameraInfo: 'Arri Alexa Mini LF • 35mm Master Anamorphic • T1.9',
  },
  {
    id: 'gal-02',
    number: '02',
    title: 'Theatrical Projection & Cinema Reel',
    category: 'Projects',
    url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'Auditorium screening test for theatrical color pass and surround mix validation.',
    cameraInfo: 'DCI-P3 Color Space • 4K Laser Projection',
  },
  {
    id: 'gal-03',
    number: '03',
    title: 'Atmospheric Stage Lighting',
    category: 'Events',
    url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'Concert & documentary live capture under haze and saturated amber/crimson beams.',
    cameraInfo: 'Sony FX9 • ISO 4000 High Base • 24-70mm GM II',
  },
  {
    id: 'gal-04',
    number: '04',
    title: 'Commercial Sound Stage Rig',
    category: 'Commercial Shoots',
    url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '4/3',
    description: 'Studio rig with motorized lighting grid and Ronin 2 stabilization setup.',
    cameraInfo: 'RED V-Raptor 8K • Zeiss Supreme 50mm • T1.5',
  },
  {
    id: 'gal-05',
    number: '05',
    title: 'Cinematic High-Contrast Portrait',
    category: 'Photography',
    // Resolved 404 URL from audit: high quality editorial cinema portrait
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '4/5',
    description: 'Editorial portrait study exploring deep chiaroscuro lighting and raw character texture.',
    cameraInfo: 'Leica SL2-S • Summilux-M 50mm • f/1.4',
  },
  {
    id: 'gal-06',
    number: '06',
    title: 'Anamorphic Frame Grading Suite',
    category: 'Video Frames',
    // Resolved 404 URL from audit: high quality film grading visual
    url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'DaVinci Resolve Studio color finishing in ACES linear pipeline with live 3D LUT preview.',
    cameraInfo: 'DaVinci Resolve Advanced Panel • Flanders OLED Monitor',
  },
  {
    id: 'gal-07',
    number: '07',
    title: 'Atmospheric Magic Hour Lighting',
    category: 'Photography',
    url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'Natural sunset backlight catching dust particles on outdoor location scout.',
    cameraInfo: 'Cooke Anamorphic/i 65mm Macro • T2.6',
  },
  {
    id: 'gal-08',
    number: '08',
    title: 'Set Camera Operator & Heavy Rig',
    category: 'Behind The Scenes',
    url: 'https://images.unsplash.com/photo-1505322022379-7c3353ee6291?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16/9',
    description: 'A-Camera operator coordinating high-speed tracking shot with full cinema follow-focus.',
    cameraInfo: 'Arri Alexa Mini LF • Ready Rig GS • Teradek Bolt 4K',
  },
];

export const INQUIRY_CATEGORIES = [
  'Creative Collaborations',
  'Film Projects',
  'Commercial Productions',
  'Music Videos',
  'Partnerships',
  'Business Inquiries',
  'General Questions',
] as const;

export const PRIVACY_POLICY = {
  effectiveDate: 'July 13, 2026',
  route: '/privacy.html',
  dataController: 'MT Production',
  sections: [
    {
      title: '1. Information We Collect',
      content: [
        'At MT Production, we collect information to provide better services to all our users. We collect information in the following ways:',
        '• Information you give us: For example, our contact forms require you to provide personal information, like your name, email address, and telephone number.',
        '• Information we get from your use of our services: We collect information about the services that you use and how you use them, like when you visit our website or view our project galleries.',
        '• Device Information: We collect device-specific information (such as your hardware model, operating system version, unique device identifiers, and mobile network information).',
      ],
    },
    {
      title: '2. How We Use Information',
      content: [
        'We use the information we collect from all of our services to provide, maintain, protect and improve them, to develop new ones, and to protect MT Production and our users. We also use this information to offer you tailored content – like giving you more relevant project updates and studio news.',
        'We may use your email address to inform you about our services, such as letting you know about upcoming film releases, casting calls, or changes to our terms, conditions, and policies.',
      ],
    },
    {
      title: '3. Information We Share',
      content: [
        'We do not share personal information with companies, organizations and individuals outside of MT Production unless one of the following circumstances applies:',
        '• With your consent: We will share personal information with companies, organizations or individuals outside of MT Production when we have your consent to do so.',
        '• For external processing: We provide personal information to our affiliates or other trusted businesses or persons to process it for us, based on our instructions and in compliance with our Privacy Policy.',
        '• For legal reasons: We will share personal information if we have a good-faith belief that access, use, preservation or disclosure of the information is reasonably necessary to meet any applicable law, regulation, legal process or enforceable governmental request.',
      ],
    },
    {
      title: '4. Data Security',
      content: [
        'We work hard to protect MT Production and our users from unauthorized access to or unauthorized alteration, disclosure or destruction of information we hold. In particular: We encrypt many of our services using SSL, and we review our information collection, storage, and processing practices regularly.',
      ],
    },
    {
      title: '5. Changes to This Policy',
      content: [
        'Our Privacy Policy may change from time to time. We will not reduce your rights under this Privacy Policy without your explicit consent. We will post any privacy policy changes on this page and, if the changes are significant, we will provide a more prominent notice.',
      ],
    },
  ],
};

export const TERMS_OF_SERVICE = {
  effectiveDate: 'July 13, 2026',
  route: '/terms.html',
  legalJurisdiction: 'MT Production',
  sections: [
    {
      title: '1. Acceptance of Terms',
      content: [
        "By accessing and using the MT Production website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services. ANY PARTICIPATION IN THIS SITE WILL CONSTITUTE ACCEPTANCE OF THIS AGREEMENT. IF YOU DO NOT AGREE TO ABIDE BY THE ABOVE, PLEASE DO NOT USE THIS SITE.",
      ],
    },
    {
      title: '2. Intellectual Property Rights',
      content: [
        "All content published and made available on our Site is the property of MT Production and the site's creators. This includes, but is not limited to images, text, logos, documents, downloadable files and anything that contributes to the composition of our Site. You may not modify, publish, transmit, participate in the transfer or sale, create derivative works, or in any way exploit, any of the content, in whole or in part, without the express written permission of MT Production.",
      ],
    },
    {
      title: '3. User Contributions',
      content: [
        'Users may post the following information on our Site: Public comments and reviews, contact forms and inquiries, and project proposals. By posting publicly on our Site, you agree not to act illegally or violate these Terms and Conditions. We reserve the right to remove any content we deem inappropriate or offensive.',
      ],
    },
    {
      title: '4. Limitation of Liability',
      content: [
        'MT Production and our directors, officers, agents, employees, subsidiaries, and affiliates will not be liable for any actions, claims, losses, damages, liabilities and expenses including legal fees from your use of the Site. While we strive for cinematic excellence, we cannot guarantee that our website will be uninterrupted, error-free, or completely secure. You agree that you use our services at your own risk.',
      ],
    },
    {
      title: '5. Governing Law',
      content: [
        'These Terms and Conditions are governed by the laws of the jurisdiction where MT Production is established. Any disputes related to these terms will be subject to the exclusive jurisdiction of the courts of that location.',
      ],
    },
  ],
  legalSummary:
    'MT Production asserts full global copyright and trademark protection over all script treatments, video footage, behind-the-scenes photographs, score audio tracks, and digital likenesses hosted on mtproductionofficial.github.io/web. Commercial duplication, reproduction, or redistribution without express written authorization is strictly prohibited under international copyright conventions.',
};
