import { site, isPlaceholder, absoluteUrl } from './site';
import { services, servicePath } from './services';
import type { FaqItem } from './types';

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
    employee: {
      '@type': 'Person',
      name: site.personName,
      jobTitle: site.role,
    },
    availableService: services.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.short,
      url: absoluteUrl(servicePath(service.slug)),
      provider: { '@id': CLINIC_ID },
      areaServed: { '@type': 'City', name: site.city },
    })),
  };

  if (!isPlaceholder(site.instagram)) schema.sameAs = [site.instagram];
  // Yalnızca makine okunur biçim doldurulduysa eklenir (bkz. site.ts).
  if (site.openingHoursSchema.length > 0) schema.openingHours = site.openingHoursSchema;

  return schema;
}

/** Alt sayfalar için kırıntı (breadcrumb) şeması. */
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

/** Sık sorulan sorular şeması. */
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

/** Site arama motorlarına site kimliğini tanıtır. */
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
