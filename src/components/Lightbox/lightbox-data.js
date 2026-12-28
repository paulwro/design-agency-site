import banner from '../../assets/work/case-banner.webp';
import webinar from '../../assets/work/case-webinar.webp';
import hoodie from '../../assets/work/case-hoodie.webp';
import docs from '../../assets/work/case-docs.webp';
import wall from '../../assets/work/case-wall.webp';
import neon from '../../assets/work/case-neon.webp';
import frames from '../../assets/work/case-frames.webp';
import poster from '../../assets/work/case-poster.webp';
import seat from '../../assets/work/case-seat.webp';
import cheat from '../../assets/work/case-cheat.webp';
import coin from '../../assets/work/case-coin.webp';
import phone from '../../assets/work/case-phone.webp';
import billboard from '../../assets/work/case-billboard.webp';
import stickers from '../../assets/work/case-stickers.webp';
import collateral from '../../assets/work/case-collateral.webp';
import ui from '../../assets/work/case-ui.webp';
import booth from '../../assets/work/case-booth.webp';
import boards from '../../assets/work/case-boards.webp';
import bento from '../../assets/work/case-bento.webp';
import badge from '../../assets/work/case-badge.webp';
import booklet from '../../assets/work/case-booklet.webp';
import cpxSocial from '../../assets/work/case-cpxsocial.webp';
import magazine from '../../assets/work/case-mag.webp';

/**
 * Lightbox content — one entry per slug.
 *
 * A lightbox is a column of blocks, in order. Two kinds, taken from Figma
 * 1785:1438 (Content Column):
 *   { type: 'image', src, alt, caption, video? }   a 700px-tall media panel + caption
 *   { type: 'text',  headline, paragraphs[] }      a 760px-max reading column
 *
 * Add a case study by adding a slug here; its "Read more" link is
 * `/work/<slug>`. Insights open from `/insight/<slug>`. Unknown slugs fall
 * back to the placeholder so a link never lands on nothing.
 */
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

const placeholder = () => ({
  blocks: [
    { type: 'image', caption: 'This is a caption for the image above.' },
    { type: 'text', headline: 'This is a headline', paragraphs: [LOREM] },
  ],
});

/* A client's images, first to last, each with a plain caption of what it is.
   The story copy is still to come from Paul: add { type: 'text' } blocks between
   the images when it is ready. Nothing here claims a result. */
const gallery = (client, images) => ({
  title: client,
  blocks: images.map(([src, what]) => ({
    type: 'image',
    src,
    alt: `${client}: ${what}`,
    caption: `${client} / ${what}`,
  })),
});

export const lightboxes = {
  work: {
    'inbox-health': gallery('Inbox Health', [
      [banner, 'Outdoor banner'],
      [webinar, 'Webinar presentation'],
      [docs, 'Sales and marketing materials'],
      [hoodie, 'Branded apparel'],
    ]),
    wigginx: gallery('Wiggin(x)', [
      [wall, 'Brand wall'],
      [poster, 'Street poster'],
      [frames, 'Type and identity elements'],
      [neon, 'Neon sign'],
    ]),
    'chief-seconds': gallery('Chief Seconds', [
      [seat, 'Presentation title'],
      [coin, 'Challenge coin'],
      [cheat, 'Presentation on screen'],
      [phone, 'LinkedIn on mobile'],
    ]),
    realizeit: gallery('Realizeit', [
      [billboard, 'Billboard'],
      [ui, 'Interface style'],
      [stickers, 'Glyph stickers'],
      [collateral, 'Sales sheets'],
    ]),
    'digital-asset-redemption': gallery('Digital Asset Redemption', [
      [booth, 'Exhibit booth'],
      [bento, 'Brand system'],
      [boards, 'Brand boards'],
    ]),
    cpx: gallery('CPX', [
      [booklet, 'Brochure'],
      [badge, 'Event badge'],
      [cpxSocial, 'Social posts'],
    ]),
    'act-of-connecticut': gallery('A Contemporary Theatre of Connecticut', [
      [magazine, 'Magazine feature'],
    ]),
    swept: placeholder(),
  },
  insight: {
    featured: placeholder(),
  },
};

export function getLightbox(kind, slug) {
  return lightboxes[kind]?.[slug] ?? placeholder();
}
