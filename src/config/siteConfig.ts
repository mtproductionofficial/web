/**
 * Centralized Site and Brand Configuration
 * Prevents hardcoding conflicting domains throughout the application.
 */

export const SITE_CONFIG = {
  // Canonical production deployment URL & repository
  productionDomain: 'https://mtproductionofficial.github.io/web',
  repositoryUrl: 'https://github.com/mtproductionofficial/web',

  // Brand Identity
  brandName: 'MT Production',
  brandShortName: 'MT.',
  tagline: 'Stories Beyond Imagination',
  foundingYear: '2024',
  primaryEmail: 'warriorsonu2@gmail.com',
  instagramHandle: '@mtproductionofficial',
  instagramUrl: 'https://www.instagram.com/mtproductionofficial/',

  // V-Card System Metadata
  systemName: 'MT Production Digital V-Card System',
  version: '1.0.0',
};

/**
 * Returns the full public profile URL for a given member slug.
 * In a production build, uses the canonical production domain.
 * If running on a live browser origin (preview/dev), can optionally return the current origin for testing.
 */
export function getMemberProfileUrl(slug: string, options?: { forceProduction?: boolean }): string {
  if (options?.forceProduction) {
    return `${SITE_CONFIG.productionDomain}/card/${slug}`;
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/card/${slug}`;
  }

  return `${SITE_CONFIG.productionDomain}/card/${slug}`;
}

/**
 * Checks whether the current runtime is on the production domain or a preview URL.
 */
export function isProductionEnvironment(): boolean {
  if (typeof window === 'undefined') return true;
  return window.location.origin === SITE_CONFIG.productionDomain;
}
