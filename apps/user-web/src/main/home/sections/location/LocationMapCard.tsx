import { useTranslations } from 'next-intl';
import Image from 'next/image';

export function LocationMapCard() {
  const t = useTranslations('home.location');
  const city = t('city');

  return (
    // From lg the card fills its column, like the about copy above it, and is as tall as
    // the copy beside it (360px at the least); corners of 32px, the map centred.
    <div className="flex items-center rounded-3xl bg-[#fefdf9] p-4 shadow-lift sm:p-8 lg:min-h-[360px] lg:rounded-[32px]">
      <div className="relative w-full">
        <Image
          alt={t('mapAlt', { city })}
          className="h-auto w-full"
          height={1086}
          sizes="(min-width: 1024px) 45vw, 100vw"
          src="/assets/images/home/location/verh.png"
          width={1448}
        />

        <div
          aria-label={t('markerLabel', { city })}
          className="absolute left-[61%] top-[51%]"
          role="img"
        >
          <span className="map-marker-pulse absolute -inset-3 rounded-full bg-amber-400/45" />
          <span className="relative block size-5 rounded-full border-4 border-amber-300 bg-orange-400 shadow-sm" />
        </div>
      </div>
    </div>
  );
}
