import { motion } from 'framer-motion';

/* Height is the movement and gets the quick tier; the copy fades over a shorter
   window, so it is legible before the panel stops growing. */
const TRANSITION = {
  height: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },          /* --ease-out-expo */
  opacity: { duration: 0.3, ease: [0.445, 0.05, 0.55, 0.95] },  /* --ease-in-out-sine */
};

/**
 * Collapse — the panel under a question or an outcome.
 *
 * What it holds is always in the page, open or not, so an agent or a crawler can
 * read an answer nobody has clicked on (2026-12-30; it used to be added on open).
 * Closed, it has no height and is inert: out of the tab order and out of a screen
 * reader's way. The prerendered page (entry-server.jsx) gets every panel open.
 */
export default function Collapse({ open, className = '', children, ...rest }) {
  if (import.meta.env.SSR) return <div className={className} {...rest}>{children}</div>;
  return (
    <motion.div
      className={`${className}${open ? ' is-open' : ''}`}
      initial={false}
      animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
      transition={TRANSITION}
      style={{ overflow: 'hidden' }}
      inert={!open}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
