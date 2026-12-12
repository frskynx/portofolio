/**
 * Privacy-friendly analytics for the portfolio.
 *
 * Pageviews and Core Web Vitals are collected by the Cloudflare Web Analytics
 * beacon (loaded only when `VITE_CF_BEACON_TOKEN` is set). Custom events go
 * through Cloudflare Zaraz. No cookies, no personal data and no visitor
 * identifiers are stored or sent by this module, so the site needs no consent
 * banner for analytics.
 *
 * Event names follow the `object_action` convention (lowercase_with_underscores).
 * Context belongs in `properties`, never in the event name.
 */

/** Values allowed in event properties. Kept primitive so nothing nested leaks. */
export type EventPropertyValue = string | number | boolean | undefined;
export type EventProperties = Record<string, EventPropertyValue>;

type Zaraz = {
  track?: (eventName: string, properties?: Record<string, EventPropertyValue>) => void;
};

declare global {
  interface Window {
    zaraz?: Zaraz;
  }
}

const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const BEACON_ID = 'cloudflare-web-analytics-beacon';
const DUPLICATE_WINDOW_MS = 300;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let beaconRequested = false;
let lastSignature = '';
let lastSignatureAt = 0;

/**
 * Injects the Cloudflare Web Analytics beacon once. An empty token disables
 * analytics entirely (useful for local development and previews).
 */
function loadCloudflareBeacon(): void {
  if (typeof document === 'undefined' || beaconRequested) return;

  const token = import.meta.env.VITE_CF_BEACON_TOKEN?.trim();
  if (!token) return;

  beaconRequested = true;

  if (document.getElementById(BEACON_ID)) return;

  const script = document.createElement('script');
  script.id = BEACON_ID;
  script.defer = true;
  script.src = BEACON_SRC;
  script.dataset.cfBeacon = JSON.stringify({ token });
  document.head.append(script);
}

/**
 * Sends a custom event to Cloudflare Zaraz. Safe to call anywhere: it is a
 * no-op when Zaraz is unavailable, and it logs to the console in development.
 *
 * A short window suppresses identical events fired in the same tick, which
 * prevents React StrictMode's double-invoked effects from double counting.
 */
export function trackEvent(eventName: string, properties: EventProperties = {}): void {
  const payload = prune(properties);

  const signature = `${eventName}:${JSON.stringify(payload)}`;
  const now = Date.now();
  const isDuplicate = signature === lastSignature && now - lastSignatureAt < DUPLICATE_WINDOW_MS;
  lastSignature = signature;
  lastSignatureAt = now;

  if (import.meta.env.DEV) {
    console.debug('[analytics]', eventName, payload, isDuplicate ? '(duplicate ignored)' : '');
  }

  if (isDuplicate) return;

  const zaraz = typeof window !== 'undefined' ? window.zaraz : undefined;
  if (typeof zaraz?.track !== 'function') return;

  try {
    zaraz.track(eventName, payload);
  } catch (error) {
    if (import.meta.env.DEV) console.debug('[analytics] track failed', eventName, error);
  }
}

/**
 * Extracts a bare hostname from a URL or mailto link for safe, non-identifying
 * reporting. Returns an empty string when nothing usable can be derived.
 */
export function destinationDomain(href?: string): string {
  if (!href) return '';
  if (href.startsWith('mailto:')) return href.slice('mailto:'.length).split('@')[1]?.toLowerCase() ?? '';
  try {
    return new URL(href, 'https://example.invalid').hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/**
 * Strips empty properties and any value that looks like an email address, so a
 * caller can never leak personal data into event properties.
 */
function prune(properties: EventProperties): Record<string, EventPropertyValue> {
  const result: Record<string, EventPropertyValue> = {};
  for (const [key, value] of Object.entries(properties)) {
    if (value === undefined || value === '') continue;
    if (typeof value === 'string' && EMAIL_PATTERN.test(value)) continue;
    result[key] = value;
  }
  return result;
}

/** Initialises the analytics module. Idempotent. */
export function initAnalytics(): void {
  loadCloudflareBeacon();
}
