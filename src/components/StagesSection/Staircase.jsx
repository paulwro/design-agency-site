import { motion, useSpring, useTransform } from 'framer-motion';

/**
 * Staircase — one line that becomes six steps.
 *
 * Six equal segments of a single solid line. Each climbs clear of the one before
 * it until only their corners come together: a step's lower-left corner sits a
 * hair (RISE) above its neighbour's upper-right, so the eye joins them but no
 * edge is shared (Paul, 2026-12-28: "just barely touching").
 *
 * The lifts are cumulative: when a joint opens, everything to its right goes up
 * with it, so the line comes apart from left to right and never tears.
 */
const STEPS = 6;
const JOINTS = STEPS - 1;
const RISE = 1.1;                                    // in line thicknesses
const smooth = (t) => t * t * (3 - 2 * t);

/** How far joint `j` (between step j and j + 1) has opened at progress `p`, 0 to 1. */
const joint = (j, p) => smooth(Math.min(1, Math.max(0, (p - (j / JOINTS) * 0.6) / 0.4)));

function lift(i, p) {
  let total = 0;
  for (let j = 0; j < i; j += 1) total += joint(j, p);
  return total * RISE;
}

function Step({ i, progress }) {
  const y = useTransform(progress, (p) => `${-lift(i, p) * 100}%`);
  // While a joint is still closed the two segments are one line, so this one
  // reaches half a pixel back to hide the seam. It lets go as the joint opens.
  const boxShadow = useTransform(progress, (p) =>
    i > 0 && joint(i - 1, p) < 0.98 ? '-0.5px 0 0 var(--color-text)' : '0 0 0 var(--color-text)');
  return <motion.span className="staircase__step" style={{ y, boxShadow }} />;
}

export default function Staircase({ progress, still = false }) {
  const eased = useSpring(progress, { stiffness: 90, damping: 24, mass: 0.6 });
  return (
    <div className="staircase" aria-hidden="true">
      {Array.from({ length: STEPS }, (_, i) =>
        still ? (
          <span className="staircase__step" style={{ transform: `translateY(${-i * RISE * 100}%)` }} key={i} />
        ) : (
          <Step i={i} progress={eased} key={i} />
        ),
      )}
    </div>
  );
}
