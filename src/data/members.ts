/**
 * MT Production Digital V-Card System
 * Member Records and Data Schema
 *
 * NOTE: Separated cleanly from UI components so a future backend
 * can replace this local data-access layer without UI redesign.
 */

export interface MemberContact {
  email?: string;
  phone?: string;
  whatsapp?: string;
}

export interface MemberSocial {
  instagram?: string;
  website?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
}

export interface MemberCardAppearance {
  accentColor?: string; // e.g. '#FFD700'
  badgeLabel?: string;  // e.g. 'EXECUTIVE'
  chipPattern?: 'gold' | 'silver' | 'bronze';
}

export interface Member {
  id: string;                  // Stable internal ID
  slug: string;                // Unique public route slug (e.g. /card/sonu)
  name: string;                // Display name
  memberId: string;            // Unique member number (e.g. MTP24001)
  designation: string;         // Role or title
  company: string;             // Company name
  tagline: string;             // Company or personal tagline
  department?: string;         // Optional department (Leadership, Direction, Performance, Writing, Production)
  status?: string;             // Optional membership status (e.g. ACTIVE)
  signature?: string;          // Stylized signature (e.g. mtwarrior)
  portrait?: string;           // Supplied portrait URL or path
  bio?: string;                // Short professional bio
  website?: string;            // Official site
  instagram?: string;          // Official Instagram
  contact?: MemberContact;     // Contact options (hidden when omitted)
  social?: MemberSocial;       // Social links (hidden when omitted)
  appearance?: MemberCardAppearance;
}

/**
 * Verified sample member records for MT Production.
 * Flagship member: Sonu (Founder & CEO)
 */
export const MEMBERS_DATA: Member[] = [
  {
    id: 'mtp-sonu',
    slug: 'sonu',
    name: 'Sonu',
    memberId: 'MTP24001',
    designation: 'Founder & CEO',
    company: 'MT Production',
    tagline: 'Stories Beyond Imagination',
    department: 'Leadership',
    status: 'ACTIVE',
    signature: 'mtwarrior',
    portrait: './images/sonu.jpg',
    bio: "The visionary leader behind MT Production, responsible for shaping company trajectory, directing creative projects from concept to theatrical finish, and championing unforgettable stories beyond imagination.",
    website: 'https://mtproductionofficial.github.io/web/',
    instagram: 'https://www.instagram.com/mtproductionofficial/',
    contact: {
      email: 'warriorsonu2@gmail.com',
    },
    social: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      website: 'https://mtproductionofficial.github.io/web/',
    },
    appearance: {
      accentColor: '#FFD700',
      badgeLabel: 'FOUNDER & CEO',
      chipPattern: 'gold',
    },
  },
  {
    id: 'mtp-sneha',
    slug: 'sneha',
    name: 'Sneha',
    memberId: 'MTP24002',
    designation: 'Female Lead & Performer',
    company: 'MT Production',
    tagline: 'Stories Beyond Imagination',
    department: 'Performance',
    status: 'ACTIVE',
    signature: 'snehamtp',
    portrait: './images/sneha.jpg',
    bio: 'Lead female performer of MT Production, delivering nuance, emotional depth, and commanding screen presence across theatrical productions and commercial campaigns.',
    website: 'https://mtproductionofficial.github.io/web/',
    instagram: 'https://www.instagram.com/mtproductionofficial/',
    contact: {
      email: 'warriorsonu2@gmail.com',
    },
    social: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      website: 'https://mtproductionofficial.github.io/web/',
    },
    appearance: {
      accentColor: '#FFD700',
      badgeLabel: 'PERFORMANCE LEAD',
      chipPattern: 'gold',
    },
  },
  {
    id: 'mtp-shivansh',
    slug: 'shivansh',
    name: 'Shivansh',
    memberId: 'MTP24003',
    designation: 'Writing & Narrative Lead',
    company: 'MT Production',
    tagline: 'Stories Beyond Imagination',
    department: 'Writing',
    status: 'ACTIVE',
    signature: 'shivamtp',
    portrait: './images/shivansh.jpg',
    bio: 'Narrative architect responsible for original screenplays, character blueprints, dialogue creation, and world-building that connect deeply with contemporary audiences.',
    website: 'https://mtproductionofficial.github.io/web/',
    instagram: 'https://www.instagram.com/mtproductionofficial/',
    contact: {
      email: 'warriorsonu2@gmail.com',
    },
    social: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      website: 'https://mtproductionofficial.github.io/web/',
    },
    appearance: {
      accentColor: '#FFD700',
      badgeLabel: 'WRITING LEAD',
      chipPattern: 'silver',
    },
  },
  {
    id: 'mtp-rohan',
    slug: 'rohan',
    name: 'Rohan',
    memberId: 'MTP24004',
    designation: 'Lead of Direction',
    company: 'MT Production',
    tagline: 'Stories Beyond Imagination',
    department: 'Direction',
    status: 'ACTIVE',
    signature: 'rohanmtp',
    portrait: './images/rohan.jpg',
    bio: 'Directorial lead transforming written scripts into striking cinematic compositions through creative blocking, actor guidance, and visual rhythm.',
    website: 'https://mtproductionofficial.github.io/web/',
    instagram: 'https://www.instagram.com/mtproductionofficial/',
    contact: {
      email: 'warriorsonu2@gmail.com',
    },
    social: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      website: 'https://mtproductionofficial.github.io/web/',
    },
    appearance: {
      accentColor: '#FFD700',
      badgeLabel: 'DIRECTION LEAD',
      chipPattern: 'silver',
    },
  },
  {
    id: 'mtp-priya',
    slug: 'priya',
    name: 'Priya',
    memberId: 'MTP24005',
    designation: 'Pre & Post Production Manager',
    company: 'MT Production',
    tagline: 'Stories Beyond Imagination',
    department: 'Production',
    status: 'ACTIVE',
    signature: 'priyamtp',
    portrait: './images/priya.jpg',
    bio: 'Coordinates the full-lifecycle production pipeline, overseeing set logistics, editorial schedules, ACES color pipelines, and post-production theatrical deliverables.',
    website: 'https://mtproductionofficial.github.io/web/',
    instagram: 'https://www.instagram.com/mtproductionofficial/',
    contact: {
      email: 'warriorsonu2@gmail.com',
    },
    social: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
      website: 'https://mtproductionofficial.github.io/web/',
    },
    appearance: {
      accentColor: '#FFD700',
      badgeLabel: 'PRODUCTION MANAGER',
      chipPattern: 'silver',
    },
  },
];

/**
 * Validates that slugs and member IDs are strictly unique.
 * Runs on module load in development to guard against integrity issues.
 */
export function validateMembersData(members: Member[] = MEMBERS_DATA): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const ids = new Set<string>();
  const memberNumbers = new Set<string>();

  for (const m of members) {
    if (slugs.has(m.slug)) {
      errors.push(`Duplicate member slug detected: "${m.slug}"`);
    }
    slugs.add(m.slug);

    if (ids.has(m.id)) {
      errors.push(`Duplicate internal ID detected: "${m.id}"`);
    }
    ids.add(m.id);

    if (memberNumbers.has(m.memberId)) {
      errors.push(`Duplicate memberId detected: "${m.memberId}"`);
    }
    memberNumbers.add(m.memberId);
  }

  return { valid: errors.length === 0, errors };
}

// Self-check validation
const validationResult = validateMembersData(MEMBERS_DATA);
if (!validationResult.valid) {
  console.error('Member records data validation failed:', validationResult.errors);
}
