import inboxCard from '../../assets/work/card-inbox-health.webp';
import wigginxCard from '../../assets/work/card-wigginx.webp';
import chiefCard from '../../assets/work/card-chief-seconds.webp';
import realizeitCard from '../../assets/work/card-realizeit.webp';
import cpxCard from '../../assets/work/card-cpx.webp';
import darCard from '../../assets/work/card-dar.webp';

// The portfolio cards. The files are 9:16; the card shows them at 5:7 (Paul, 2026-12-31:
// too tall), and `crop` is the part of the height each picture keeps.
// Each opens that client's lightbox.
export const workSamples = [
  { id: 'inbox-health', client: 'Inbox Health', src: inboxCard, crop: '50% 57%' },
  { id: 'wigginx', client: 'Wiggin(x)', src: wigginxCard, crop: '50% 0%' },
  { id: 'chief-seconds', client: 'Chief Seconds', src: chiefCard, crop: '50% 45%' },
  { id: 'realizeit', client: 'Realizeit', src: realizeitCard, crop: '50% 14%' },
  { id: 'cpx', client: 'CPX', src: cpxCard, crop: '50% 66%' },
  { id: 'digital-asset-redemption', client: 'Digital Asset Redemption', src: darCard, crop: '50% 20%' },
];
