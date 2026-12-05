import { Member } from '../data/members';
import { getMemberProfileUrl } from '../config/siteConfig';

/**
 * Escapes characters for vCard 3.0 (RFC 2426)
 * Backslashes, semicolons, and commas must be escaped with a backslash.
 */
function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

/**
 * Generates a valid vCard 3.0 formatted string for a member.
 * Only includes fields that actually have supplied, non-empty values.
 */
export function generateVCardString(member: Member): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(member.name)}`,
    `N:;${escapeVCardValue(member.name)};;;`,
    `ORG:${escapeVCardValue(member.company || 'MT Production')}`,
  ];

  if (member.designation) {
    lines.push(`TITLE:${escapeVCardValue(member.designation)}`);
  }

  if (member.department) {
    lines.push(`ROLE:${escapeVCardValue(member.department)}`);
  }

  // Contact email
  if (member.contact?.email) {
    lines.push(`EMAIL;TYPE=INTERNET,PREF:${escapeVCardValue(member.contact.email.trim())}`);
  }

  // Contact phone
  if (member.contact?.phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${escapeVCardValue(member.contact.phone.trim())}`);
  }

  // Official website
  if (member.website) {
    lines.push(`URL;TYPE=WORK:${member.website.trim()}`);
  }

  // Public digital profile URL
  const profileUrl = getMemberProfileUrl(member.slug, { forceProduction: true });
  lines.push(`URL;TYPE=PREF:${profileUrl}`);

  // Social URLs
  if (member.instagram || member.social?.instagram) {
    const ig = member.instagram || member.social?.instagram;
    lines.push(`X-SOCIALPROFILE;TYPE=instagram:${ig}`);
  }

  // Note containing member number and tagline
  const noteParts = [
    member.tagline || 'Stories Beyond Imagination',
    `MT Production Member ID: ${member.memberId}`,
  ];
  if (member.bio) {
    noteParts.push(member.bio);
  }
  lines.push(`NOTE:${escapeVCardValue(noteParts.join(' — '))}`);

  // Revision timestamp
  lines.push(`REV:${new Date().toISOString()}`);

  lines.push('END:VCARD');

  return lines.join('\r\n');
}

/**
 * Triggers browser download of the generated .vcf file.
 * Returns true on success.
 */
export function downloadVCard(member: Member): boolean {
  try {
    const vcardContent = generateVCardString(member);
    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    // Safe filename based on slug: e.g. "sonu-vcard.vcf"
    const safeSlug = member.slug.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    anchor.download = `${safeSlug}-vcard.vcf`;
    anchor.style.display = 'none';

    document.body.appendChild(anchor);
    anchor.click();

    // Clean up
    setTimeout(() => {
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    }, 200);

    return true;
  } catch (error) {
    console.error('Failed to generate or download vCard:', error);
    return false;
  }
}
