/**
 * MT Production — V-Card System Security Configuration
 *
 * Centralized security settings and universal passcode access gate for the
 * MT Production Member V-Card Digital Identity System.
 *
 * IMPORTANT SECURITY LIMITATION:
 * This project is currently a frontend-only application. A passcode hardcoded in
 * client-side JavaScript can be discovered by someone inspecting the website's
 * code, bundle, or network resources. This serves as a basic client-side access
 * gate to prevent unauthorized incidental browsing. If genuine confidentiality,
 * enterprise access control, or sensitive credential protection is required,
 * implement server-side verification and authenticated token exchanges before
 * exposing V-Card data or profile endpoints.
 */

export const VCARD_SECURITY_CONFIG = {
  /**
   * Universal passcode required to unlock the V-Card system.
   */
  UNIVERSAL_PASSCODE: '28150706',

  /**
   * Heading and branding text
   */
  HEADING: 'RESTRICTED ACCESS',
  SUBHEADING: 'MT PRODUCTION · MEMBER V-CARD SYSTEM',
  DESCRIPTION: 'Authorized personnel only. Enter the master access passcode to view digital identity credentials.',
} as const;

/**
 * Validates the user input against the universal passcode.
 * Trims accidental leading/trailing whitespace.
 */
export function verifyVCardPasscode(input: string): boolean {
  if (!input) return false;
  return input.trim() === VCARD_SECURITY_CONFIG.UNIVERSAL_PASSCODE;
}

/**
 * Pure in-memory session unlock state.
 * Strictly NEVER written to localStorage, sessionStorage, cookies, or URL parameters.
 * Automatically cleared on page reload or when navigating away from /vcard routes.
 */
let isUnlockedInMemory = false;

export function getVCardLockStatus(): boolean {
  return isUnlockedInMemory;
}

export function setVCardLockStatus(unlocked: boolean): void {
  isUnlockedInMemory = unlocked;
}
