import { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_LOCALE, SITE_NAME, absoluteUrl } from '../lib/site';

export interface PageMetaProps {
  title: string;
  description: string;
  /** Site-relative path used to build the canonical URL. */
  path: string;
  image?: string;
  imageAlt?: string;
  robots?: string;
  type?: string;
  /** Route-scoped structured data, replaced (not appended) on each route. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const ROUTE_JSON_LD_SELECTOR = 'script[type="application/ld+json"][data-route-jsonld]';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.append(tag);
  }
  tag.content = content;
}

export function PageMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  robots = 'index, follow',
  type = 'website',
  jsonLd,
}: PageMetaProps) {
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const canonical = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('property', 'og:locale', SITE_LOCALE);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertMeta('name', 'twitter:image:alt', imageAlt);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.append(canonicalLink);
    }
    canonicalLink.href = canonical;

    // Keep a single managed JSON-LD tag so switching routes never stacks tags.
    const existing = document.head.querySelector<HTMLScriptElement>(ROUTE_JSON_LD_SELECTOR);
    if (jsonLdText) {
      const script = existing ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-jsonld', '');
      script.textContent = jsonLdText;
      if (!existing) document.head.append(script);
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, path, image, imageAlt, robots, type, jsonLdText]);

  return null;
}
