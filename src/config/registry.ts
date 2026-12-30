import type { WeddingConfig } from './types';
import { aanyaWedsVihaan } from '../weddings/aanya-weds-vihaan/config';

/**
 * Registry of all published wedding invitations.
 * To add a new customer wedding:
 * 1. Duplicate src/weddings/aanya-weds-vihaan/ to src/weddings/<new-slug>/
 * 2. Update its config.ts and drop photos in assets/
 * 3. Import and register it below
 * 4. Add a rewrite rule in vercel.json (optional — catch-all handles SPA routes; explicit rewrite serves SSG meta tags for WhatsApp)
 */
export const WEDDING_REGISTRY: Record<string, WeddingConfig> = {
  [aanyaWedsVihaan.slug]: aanyaWedsVihaan,
};

export const DEFAULT_WEDDING_SLUG = aanyaWedsVihaan.slug;

export function resolveWeddingConfig(pathname: string): WeddingConfig {
  const cleaned = pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
  if (cleaned && WEDDING_REGISTRY[cleaned]) {
    return WEDDING_REGISTRY[cleaned];
  }
  return WEDDING_REGISTRY[DEFAULT_WEDDING_SLUG];
}
