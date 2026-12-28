import inboxhealthLogo from '../../assets/home-logos/inboxhealth.svg';
import realizeitLogo from '../../assets/home-logos/realizeit.svg';
import darLogo from '../../assets/home-logos/dar.svg';
import wigginxLogo from '../../assets/home-logos/wigginx.svg';
import inboxCard from '../../assets/work/card-inbox-health.webp';
import wigginxCard from '../../assets/work/card-wigginx.webp';
import chiefCard from '../../assets/work/card-chief-seconds.webp';
import realizeitCard from '../../assets/work/card-realizeit.webp';
import cpxCard from '../../assets/work/card-cpx.webp';
import darCard from '../../assets/work/card-dar.webp';

// Each logo is a 200 x 73 artboard exported from Figma (1015:946) with the
// mark already placed and sized inside it, so the row stays equitable without
// any resizing in code. To swap one, draw it on a 200 x 73 artboard and drop the
// SVG into assets/home-logos. Single-colour artwork only (painted with --color-text).
//
// `mark` is how much of the 200 the artwork itself fills. On a phone the empty
// artboard either side is cropped away so all four stay on one row and readable;
// they still share one scale, so their relative sizes never change.
export const clientLogos = [
  { id: 'inboxhealth', logo: inboxhealthLogo, alt: 'Inbox Health', mark: 158 },
  { id: 'realizeit', logo: realizeitLogo, alt: 'Realize it', mark: 106 },
  { id: 'dar', logo: darLogo, alt: 'Digital Asset Redemption', mark: 126 },
  { id: 'wigginx', logo: wigginxLogo, alt: 'Wiggin(x)', mark: 100 },
];

// The tall portfolio cards, 350 x 622. Each opens that client's lightbox.
export const workSamples = [
  { id: 'inbox-health', client: 'Inbox Health', src: inboxCard },
  { id: 'wigginx', client: 'Wiggin(x)', src: wigginxCard },
  { id: 'chief-seconds', client: 'Chief Seconds', src: chiefCard },
  { id: 'realizeit', client: 'Realizeit', src: realizeitCard },
  { id: 'cpx', client: 'CPX', src: cpxCard },
  { id: 'digital-asset-redemption', client: 'Digital Asset Redemption', src: darCard },
];
