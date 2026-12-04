import { useEffect } from 'react';
import { SITE_CONFIG } from '@/config/site';

interface PageHeadProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function PageHead({
  title,
  description,
  path,
  noIndex = false,
  structuredData,
}: PageHeadProps) {
  useEffect(() => {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
    const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${baseUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const ogImageUrl = `${baseUrl}/og-image.png`;
    const fullTitle = path === '/' ? title : `${title} | ${SITE_CONFIG.brandName}`;

    document.title = fullTitle;

    upsertCanonical(canonicalUrl);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    );
    upsertMeta('meta[name="description"]', 'name', 'description', description);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    const scriptId = 'gooses-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    const breadcrumbItems =
      normalizedPath === '/'
        ? [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${baseUrl}/`,
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${baseUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: title,
              item: canonicalUrl,
            },
          ];

    const jsonLd = structuredData ?? {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: SITE_CONFIG.brandName,
          description: SITE_CONFIG.description,
          slogan: SITE_CONFIG.slogan,
          url: `${baseUrl}/`,
          logo: `${baseUrl}/favicon.svg`,
          sameAs: SITE_CONFIG.socials.map((s) => s.url),
        },
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: SITE_CONFIG.brandName,
          url: `${baseUrl}/`,
          inLanguage: 'pt-BR',
          publisher: { '@id': `${baseUrl}/#organization` },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: fullTitle,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${baseUrl}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ],
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [title, description, path, noIndex, structuredData]);

  return null;
}
