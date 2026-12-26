import { site, isPlaceholder, absoluteUrl } from './site';
import { services, servicePath } from '../content/services';
import type { FaqItem } from '../content/types';

const CLINIC_ID = `${site.url}/#kurulus`;

/** Site genelinde kullanılan LocalBusiness / MedicalBusiness şeması. */
export function clinicSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': CLINIC_ID,
    name: site.businessName,
    alternateName: site.clinicName,
    url: site.url,
    description: `${site.city}’de batık tırnak, nasır, tırnak mantarı, diyabetik ayak ve medikal ayak bakımı konularında podolojik bakım ve bilgilendirme.`,
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl(isPlaceholder(site.logo) ? '/favicon.svg' : site.logo),
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: site.city,
      addressCountry: 'TR',
    },
    areaServed: { '@type': 'City', name: site.city },
    medicalSpecialty: 'Podiatric',
    employee: { '@type': 'Person', name: site.personName, jobTitle: site.role },
    availableService: services.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.summary,
      url: absoluteUrl(servicePath(service.slug)),
      provider: { '@id': CLINIC_ID },
      areaServed: { '@type': 'City', name: site.city },
    })),
  };

  if (!isPlaceholder(site.instagram)) schema.sameAs = [site.instagram];
  if (!isPlaceholder(site.email)) schema.email = site.email;
  // Yalnızca makine okunur biçim doldurulduysa eklenir (bkz. site.ts).
  if (site.openingHoursSchema.length > 0) schema.openingHours = site.openingHoursSchema;

  return schema;
}

export function breadcrumbSchema(items: { label: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  image: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    inLanguage: 'tr-TR',
    author: { '@type': 'Person', name: site.personName, jobTitle: site.role },
    publisher: { '@id': CLINIC_ID },
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.businessName,
    inLanguage: 'tr-TR',
    publisher: { '@id': CLINIC_ID },
  };
}
