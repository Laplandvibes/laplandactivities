import type { ReactNode } from 'react';
import { respImg } from '../lib/respImg';
import { focalFor } from '../data/images';
import type { HeroVideo } from '../data/heroVideo';
import PhotoCredit from './PhotoCredit';

/**
 * Top of every category, destination and guide page (the owner 18.12.2026: on a computer the animal page showed only a reindeer's
 * fur). The photo has a frame of its own, so its subject shows whole at every width, and no text or shade lies on it: text on the
 * left, photo on the right; below 1024 px the photo comes first. Model: OpenBot Shared/korjaukset-20261218/malli/elaimet.html.
 */
/** Otsikkoa ei tavuteta, joten pitkä sana ("Noorderlichttochten") pienentää kirjainta, kunnes se mahtuu palstaan. Merkki on noin 0,49 em. */
const pitkanSananKoko = (title: ReactNode) => {
  const pisin = typeof title === 'string' ? Math.max(...title.split(/[\s-]+/).map((s) => s.length)) : 0;
  return pisin > 13 ? { fontSize: `min(calc(100cqi / ${(pisin * 0.49).toFixed(2)}), 3.9rem)` } : undefined;
};

export default function SplitHero({ image, alt, video, title, above, matala = false, children }: {
  image: string;
  alt: string;
  video?: HeroVideo;
  title: ReactNode;
  /** What stands above the heading: the way back, a small label. */
  above?: ReactNode;
  /** Matalampi kuva, jotta sen alla olevat valinnat näkyvät ensimmäisessä ruudussa. */
  matala?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="bg-deep-night px-4 pt-16 sm:px-6 xl:px-8">
      <div className={`mx-auto grid max-w-7xl gap-5 pt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:items-center lg:gap-11 ${matala ? 'pb-2 lg:pb-3 lg:pt-6' : 'pb-8 lg:pb-10 lg:pt-8'}`}>
        <div className="min-w-0 lg:order-2">
          <div className={`relative overflow-hidden rounded-[22px] bg-[#C9D6E6] lg:rounded-[28px] ${matala ? 'h-[190px] sm:h-[320px] lg:h-[clamp(300px,44vh,440px)]' : 'h-[232px] sm:h-[420px] lg:h-[520px]'}`} data-lv-tp-tausta="hero">
            <img
              src={image}
              {...respImg(image, 'split')}
              alt={alt}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: focalFor(image) }}
              loading="eager" decoding="async" width="1600" height="1200" fetchPriority="high"
            />
            {/* The photo stays under the video: it is what readers who asked for less motion see. The video has no sound. */}
            {video && (
              <video className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" autoPlay muted loop playsInline preload="metadata" poster={image} aria-hidden="true">
                <source src={video.webm} type="video/webm" />
                <source src={video.mp4} type="video/mp4" />
              </video>
            )}
          </div>
          <PhotoCredit src={image} />
        </div>
        <div className="min-w-0 [container-type:inline-size] lg:order-1">
          {above}
          <h1 className="font-heading lv-head text-[3.1rem] leading-[0.98] tracking-wide text-balance sm:text-6xl lg:text-[4.75rem]" style={pitkanSananKoko(title)}>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}
