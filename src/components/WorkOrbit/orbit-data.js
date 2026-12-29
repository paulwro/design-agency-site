import neon from '../../assets/work/hero-wigginx-neon.webp';
import hoodie from '../../assets/work/hero-inbox-hoodie.webp';
import coin from '../../assets/work/hero-chief-coin.webp';
import booth from '../../assets/work/hero-dar-booth.webp';
import booklet from '../../assets/work/hero-cpx-booklet.webp';
import scrollLoop from '../../assets/work/orbit-inbox-scroll.mp4';
import scrollPoster from '../../assets/work/orbit-inbox-scroll-poster.webp';

/**
 * The circulating work samples, in clockwise order. Six, set large (Paul,
 * 2026-12-29: fewer, at the scale of ramp.com's hero; it was ten small ones).
 * `ratio` is the crop, `w` the width as a share of the orbit's radius: tall pieces
 * are narrower, so every piece carries about the same weight. Stills are the
 * hero-* files, 1100 wide, because they show at up to about 600.
 * `slug` opens that client's lightbox at /work/<slug>.
 * Add `video` (a short silent loop, 720 wide, under ~400 KB) to make a sample move;
 * `src` is then its first frame, shown until it plays and under reduced motion.
 */
export const orbitWork = [
  { src: neon, ratio: '4 / 3', w: 1.14, slug: 'wigginx', alt: 'Wiggin(x) neon sign' },
  { src: hoodie, ratio: '4 / 5', w: 0.86, slug: 'inbox-health', alt: 'Inbox Health branded hoodie' },
  { src: coin, ratio: '3 / 2', w: 1.16, slug: 'chief-seconds', alt: 'Chief Seconds challenge coin' },
  { src: booth, ratio: '4 / 3', w: 1.1, slug: 'digital-asset-redemption', alt: 'Digital Asset Redemption exhibit booth' },
  { src: scrollPoster, video: scrollLoop, ratio: '3 / 2', w: 1.16, slug: 'inbox-health', alt: 'Inbox Health website on a laptop' },
  { src: booklet, ratio: '4 / 3', w: 1.06, slug: 'cpx', alt: 'CPX brochure covers' },
];
