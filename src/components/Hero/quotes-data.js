import inboxHealthLogo from '../../assets/testimonials/inbox-health-logo.svg';

// Home's stat card (components/StatQuote). To add a quote: the figure and the
// line that explains it, the quote itself (no wrapping quote marks, those render
// in the component), the person's name, their title and company (`role`), and the
// logo. `bg` and `fg` are fixed, the same in light and dark, as they are for the
// testimonial slider's cards.
export const featuredQuotes = [
  {
    id: 'inbox-health-kaluza',
    stat: '$55M',
    statContext: 'Raised to date,\npost rebrand',
    quote:
      'It’s almost impossible to imagine the Inbox Health brand without the great redesign effort Paul led and delivered on.',
    name: 'Simon Kaluza',
    role: 'CTO & Co-Founder, Inbox Health',
    logo: inboxHealthLogo,
    logoAlt: 'Inbox Health',
    logoWidth: 155,
    logoHeight: 22,
    bg: 'var(--color-inbox-blue)',
    fg: '#000000',
  },
];
