export interface VCardProfile {
  id: string;
  slug: string;
  name: string;
  codename?: string;
  title: string;
  department: string;
  badgeNumber: string;
  company: string;
  avatar: string;
  phone: string;
  rawPhone: string;
  whatsapp?: string;
  email: string;
  website: string;
  location: string;
  bio: string;
  quote?: string;
  bloodGroup?: string;
  dob?: string;
  issueDate: string;
  expiryDate: string;
  securityClearance: string;
  skills: string[];
  credits?: string[];
  socials: {
    instagram?: string;
    linkedin?: string;
    imdb?: string;
    twitter?: string;
    youtube?: string;
  };
  isCustom?: boolean;
  createdAt?: string;
}

export const DEFAULT_VCARDS: VCardProfile[] = [
  {
    id: 'sonu',
    slug: 'sonu',
    name: 'Sonu',
    codename: 'WARRIOR',
    title: 'FOUNDER & EXECUTIVE PRODUCER',
    department: 'Leadership & Executive',
    badgeNumber: 'MT-240001',
    company: 'MT Production',
    avatar: '/images/sonu.jpg',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: 'Founder and visionary driving MT Production. Oversees executive slate financing, principal directorial attachments, and international festival distribution.',
    quote: 'Every frame must tell an undeniable story, or it does not make the final cut.',
    bloodGroup: 'O+',
    dob: '1998-04-12',
    issueDate: '2024-01-01',
    expiryDate: 'PERMANENT',
    securityClearance: 'LEVEL 5 // EXECUTIVE CHIEF',
    skills: ['Executive Production', 'Creative Direction', 'Film Financing', 'Showrunner'],
    credits: [
      'WARRIORS (Executive Producer)',
      'ONE VISION (Studio Head)',
      'SILENT GOODBYE (Creative Supervisor)',
    ],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'shivansh',
    slug: 'shivansh',
    name: 'Shivansh',
    codename: 'SHIVA',
    title: 'WRITING HEAD & STORY ARCHITECT',
    department: 'Writing & Narrative',
    badgeNumber: 'MT-240002',
    company: 'MT Production',
    avatar: '/images/shivansh.jpg',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: 'Narrative Architect and Head of Screenwriting. Specializes in multi-layered character arcs, high-tension cinematic screenplays, and world-building.',
    quote: 'The screenplay is the architecture of imagination; without structural truth, cinematography is just empty light.',
    bloodGroup: 'B+',
    dob: '2006-07-28',
    issueDate: '2024-01-15',
    expiryDate: '2027-12-31',
    securityClearance: 'LEVEL 4 // SCREENPLAY LEAD',
    skills: ['Screenwriting', 'Story Development', 'Dialogue Architecture', 'World Building'],
    credits: [
      'WARRIORS (Original Screenplay)',
      'SHARP DART (Story Concept)',
      'SILENT GOODBYE (Co-Writer)',
    ],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
    },
  },
  {
    id: 'sneha',
    slug: 'sneha',
    name: 'Sneha',
    codename: 'DARK QUEEN',
    title: 'LEAD PERFORMANCE ARTIST',
    department: 'Talent & Performance',
    badgeNumber: 'MT-240003',
    company: 'MT Production',
    avatar: '/images/sneha.jpg',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: 'Lead performer and screen artist representing the emotional depth and identity of MT Production films.',
    quote: 'Emotion cuts deeper than spoken dialogue. The lens captures what the eyes cannot hide.',
    bloodGroup: 'A+',
    dob: '2001-09-18',
    issueDate: '2024-02-01',
    expiryDate: '2027-12-31',
    securityClearance: 'LEVEL 4 // KEY CAST',
    skills: ['Method Acting', 'Screen Presence', 'Emotional Depth', 'Voice Staging'],
    credits: [
      'WARRIORS (Lead Role)',
      'ONE VISION (Key Cast)',
      'MT Studio Monograph 2024',
    ],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
    },
  },
  {
    id: 'rohan',
    slug: 'rohan',
    name: 'Rohan',
    codename: 'RONNY',
    title: 'HEAD OF DIRECTION',
    department: 'Direction & Staging',
    badgeNumber: 'MT-240004',
    company: 'MT Production',
    avatar: '/images/rohan.jpg',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: 'Director transforming complex screenplays into visceral cinematic spectacles with choreography, visual rhythm, and precise actor guidance.',
    quote: 'Directing is the choreography of time, light, and human tension.',
    bloodGroup: 'AB+',
    dob: '1997-11-05',
    issueDate: '2024-02-10',
    expiryDate: '2027-12-31',
    securityClearance: 'LEVEL 4 // PRINCIPAL DIRECTOR',
    skills: ['Film Direction', 'Visual Composition', 'Actor Guidance', 'Set Blocking'],
    credits: [
      'SHARP DART (Lead Director)',
      'WARRIORS (Principal Direction)',
      'Commercial Campaign 2024',
    ],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
    },
  },
  {
    id: 'priya',
    slug: 'priya',
    name: 'Priya',
    codename: 'PIHU',
    title: 'POST-PRODUCTION & WORKFLOW MANAGER',
    department: 'Post-Production',
    badgeNumber: 'MT-240005',
    company: 'MT Production',
    avatar: '/images/priya.jpg',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: 'Supervises complete post-production mastering, color pipelines, sound engineering schedules, and DCP theatrical deliveries.',
    quote: 'Precision in post-production is where the rhythm of the story is forged.',
    bloodGroup: 'O-',
    dob: '1999-03-24',
    issueDate: '2024-02-15',
    expiryDate: '2027-12-31',
    securityClearance: 'LEVEL 4 // POST SUPERVISOR',
    skills: ['DaVinci Resolve', 'Editorial Workflows', 'DCP Mastering', 'ACES Pipeline'],
    credits: [
      'ONE VISION (Post Supervisor)',
      'WARRIORS (Editorial Pipeline Manager)',
      'SHARP DART (Master Delivery Coordinator)',
    ],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
    },
  },
];

const LOCAL_STORAGE_KEY = 'mt_production_custom_vcards';

/**
 * Get all V-Cards (defaults + user-created cards from localStorage)
 */
export function getAllVCards(): VCardProfile[] {
  let customCards: VCardProfile[] = [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      customCards = JSON.parse(raw);
      // Migrate any legacy Unsplash or root-relative portraits to subdirectory-safe relative images
      customCards = customCards.map((c) => {
        const idLower = (c.id || '').toLowerCase();
        const slugLower = (c.slug || '').toLowerCase();
        const isUnsplash = c.avatar && c.avatar.includes('images.unsplash.com');

        if ((idLower === 'sonu' || slugLower === 'sonu') && isUnsplash) {
          return { ...c, avatar: './images/sonu.jpg' };
        }
        if ((idLower === 'shivansh' || slugLower === 'shivansh' || idLower === 'aryan' || slugLower === 'aryan') && isUnsplash) {
          return { ...c, avatar: './images/shivansh.jpg', name: c.name === 'Aryan' ? 'Shivansh' : c.name, id: 'shivansh', slug: 'shivansh' };
        }
        if ((idLower === 'rohan' || slugLower === 'rohan') && isUnsplash) {
          return { ...c, avatar: './images/rohan.jpg' };
        }
        if ((idLower === 'priya' || slugLower === 'priya') && isUnsplash) {
          return { ...c, avatar: './images/priya.jpg' };
        }
        if ((idLower === 'sneha' || slugLower === 'sneha') && isUnsplash) {
          return { ...c, avatar: './images/sneha.jpg' };
        }
        if (c.avatar && c.avatar.startsWith('/images/')) {
          return { ...c, avatar: `.${c.avatar}` };
        }
        return c;
      });
    }
  } catch (err) {
    console.error('Failed to load custom vcards from storage:', err);
  }

  // Merge: custom cards take precedence if matching ID or slug
  const customSlugs = new Set(customCards.map((c) => c.slug.toLowerCase()));
  const filteredDefaults = DEFAULT_VCARDS.filter(
    (d) => !customSlugs.has(d.slug.toLowerCase())
  );

  return [...filteredDefaults, ...customCards];
}

/**
 * Retrieve a specific card by slug or id
 */
export function getVCardBySlug(slug: string): VCardProfile | null {
  const normalized = slug.trim().toLowerCase().replace(/\.html$/, '');
  const all = getAllVCards();
  return (
    all.find(
      (c) =>
        c.slug.toLowerCase() === normalized ||
        c.id.toLowerCase() === normalized ||
        (normalized === 'aryan' && (c.slug.toLowerCase() === 'shivansh' || c.id.toLowerCase() === 'shivansh')) ||
        (normalized === 'shivansh' && (c.slug.toLowerCase() === 'aryan' || c.id.toLowerCase() === 'aryan'))
    ) || null
  );
}

/**
 * Save or update a custom VCard in localStorage
 */
export function saveCustomVCard(card: VCardProfile): VCardProfile {
  const current = getCustomVCards();
  const existingIndex = current.findIndex(
    (c) => c.id === card.id || c.slug.toLowerCase() === card.slug.toLowerCase()
  );

  const updatedCard: VCardProfile = {
    ...card,
    isCustom: true,
    createdAt: card.createdAt || new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    current[existingIndex] = updatedCard;
  } else {
    current.push(updatedCard);
  }

  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.error('Failed to save vcard to localStorage:', err);
  }

  return updatedCard;
}

/**
 * Delete a custom VCard by ID
 */
export function deleteCustomVCard(id: string): boolean {
  const current = getCustomVCards();
  const filtered = current.filter((c) => c.id !== id && c.slug !== id);
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch {
    return false;
  }
}

/**
 * Get only custom user-created VCards
 */
export function getCustomVCards(): VCardProfile[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Generate standard RFC 6350 / vCard 3.0 string
 */
export function generateVCardString(card: VCardProfile): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${card.name}`,
    `ORG:${card.company || 'MT Production'}`,
    `TITLE:${card.title}`,
  ];

  if (card.rawPhone || card.phone) {
    const cleanPhone = (card.rawPhone || card.phone).replace(/[^\d+]/g, '');
    lines.push(`TEL;TYPE=CELL,VOICE:${cleanPhone}`);
  }

  if (card.email) {
    lines.push(`EMAIL;TYPE=PREF,INTERNET:${card.email}`);
  }

  if (card.website) {
    lines.push(`URL:${card.website}`);
  }

  if (card.location) {
    lines.push(`ADR;TYPE=WORK:;;${card.location};;;;`);
  }

  if (card.dob) {
    // Standard vcard BDAY format YYYYMMDD
    const cleanDob = card.dob.replace(/[-]/g, '');
    lines.push(`BDAY:${cleanDob}`);
  }

  const noteParts = [
    `MT Production Digital ID: ${card.badgeNumber}`,
    card.department ? `Department: ${card.department}` : '',
    card.codename ? `Codename: ${card.codename}` : '',
    card.bloodGroup ? `Blood Group: ${card.bloodGroup}` : '',
    card.securityClearance ? `Clearance: ${card.securityClearance}` : '',
  ].filter(Boolean);

  lines.push(`NOTE:${noteParts.join(' | ')}`);
  lines.push('END:VCARD');

  return lines.join('\r\n');
}

/**
 * Triggers native .vcf contact card download
 */
export function downloadVCardFile(card: VCardProfile): void {
  const vcardText = generateVCardString(card);
  const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeName = card.name.replace(/[^a-zA-Z0-9]/g, '_');
  anchor.href = url;
  anchor.download = `${safeName}_MT_Production.vcf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/**
 * Export custom cards to JSON
 */
export function exportVCardsJSON(): string {
  const cards = getCustomVCards();
  return JSON.stringify(cards, null, 2);
}

/**
 * Import custom cards from JSON string
 */
export function importVCardsJSON(jsonString: string): { success: boolean; count: number } {
  try {
    const parsed = JSON.parse(jsonString);
    if (!Array.isArray(parsed)) {
      return { success: false, count: 0 };
    }
    const current = getCustomVCards();
    const map = new Map<string, VCardProfile>();
    current.forEach((c) => map.set(c.slug.toLowerCase(), c));
    parsed.forEach((c) => {
      if (c.name && c.slug) {
        map.set(c.slug.toLowerCase(), { ...c, isCustom: true });
      }
    });
    const merged = Array.from(map.values());
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
    return { success: true, count: parsed.length };
  } catch (err) {
    console.error('Import error:', err);
    return { success: false, count: 0 };
  }
}
