import neon from '../../assets/work/orbit-wigginx-neon.webp';
import frames from '../../assets/work/orbit-wigginx-frames.webp';
import coin from '../../assets/work/orbit-chief-coin.webp';
import typeLoop from '../../assets/work/orbit-chief-type.mp4';
import typePoster from '../../assets/work/orbit-chief-type-poster.webp';
import scrollLoop from '../../assets/work/orbit-inbox-scroll.mp4';
import scrollPoster from '../../assets/work/orbit-inbox-scroll-poster.webp';
import hoodie from '../../assets/work/orbit-inbox-hoodie.webp';
import ui from '../../assets/work/orbit-realizeit-ui.webp';
import booth from '../../assets/work/orbit-dar-booth.webp';
import magazine from '../../assets/work/orbit-act-magazine.webp';
import booklet from '../../assets/work/orbit-cpx-booklet.webp';

/**
 * The circulating work samples, in clockwise order. `ratio` is the crop,
 * `w` the width as a share of the orbit's radius: tall pieces are narrower and
 * wide ones wider, so every piece carries about the same weight.
 * `slug` opens that client's lightbox at /work/<slug>.
 * Add `video` (a short silent loop, 720 wide, under ~400 KB) to make a sample move;
 * `src` is then its first frame, shown until it plays and under reduced motion.
 */
export const orbitWork = [
  { src: neon, ratio: '4 / 3', w: 0.62, slug: 'wigginx', alt: 'Wiggin(x) neon sign' },
  { src: hoodie, ratio: '4 / 5', w: 0.48, slug: 'inbox-health', alt: 'Inbox Health branded hoodie' },
  { src: coin, ratio: '3 / 2', w: 0.62, slug: 'chief-seconds', alt: 'Chief Seconds challenge coin' },
  { src: ui, ratio: '1 / 1', w: 0.52, slug: 'realizeit', alt: 'Realizeit interface style' },
  { src: booth, ratio: '4 / 3', w: 0.6, slug: 'digital-asset-redemption', alt: 'Digital Asset Redemption exhibit booth' },
  { src: scrollPoster, video: scrollLoop, ratio: '3 / 2', w: 0.62, slug: 'inbox-health', alt: 'Inbox Health website on a laptop' },
  { src: typePoster, video: typeLoop, ratio: '4 / 3', w: 0.6, slug: 'chief-seconds', alt: 'Chief Seconds type and color system' },
  { src: magazine, ratio: '3 / 2', w: 0.6, slug: 'act-of-connecticut', alt: 'A Contemporary Theatre of Connecticut magazine spread' },
  { src: frames, ratio: '3 / 2', w: 0.6, slug: 'wigginx', alt: 'Wiggin(x) brand elements in frames' },
  { src: booklet, ratio: '4 / 3', w: 0.58, slug: 'cpx', alt: 'CPX brochure covers' },
];
