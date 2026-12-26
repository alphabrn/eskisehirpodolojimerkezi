import type { Service } from '../types';
import { batikTirnak } from './batik-tirnak';
import { nasir } from './nasir';
import { tirnakMantari } from './tirnak-mantari';
import { diyabetikAyak } from './diyabetik-ayak';
import { medikalAyakBakimi } from './medikal-ayak-bakimi';
import { topukCatlaklari } from './topuk-catlaklari';
import { tirnakTeli } from './tirnak-teli';
import { sigilBakimi } from './sigil-bakimi';
import { ayakBakimiOnerileri } from './ayak-bakimi-onerileri';

/** Site genelindeki hizmet sırası. */
export const services: Service[] = [
  batikTirnak,
  nasir,
  tirnakMantari,
  diyabetikAyak,
  medikalAyakBakimi,
  topukCatlaklari,
  tirnakTeli,
  sigilBakimi,
  ayakBakimiOnerileri,
];

/** Ana sayfada geniş yerleşimle öne çıkarılan hizmetler. */
export const featuredSlugs = ['batik-tirnak', 'diyabetik-ayak', 'medikal-ayak-bakimi'];

export const featuredServices = featuredSlugs
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is Service => Boolean(service));

export function serviceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function servicePath(slug: string): string {
  return `/hizmetler/${slug}/`;
}

/** 1 tabanlı, iki haneli sıra numarası — '01', '02' ... */
export function serviceNumber(slug: string): string {
  const index = services.findIndex((service) => service.slug === slug);
  return String(index + 1).padStart(2, '0');
}
