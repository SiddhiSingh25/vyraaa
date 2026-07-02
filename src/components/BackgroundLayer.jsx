import { motion } from "framer-motion";

/**
 * Renders the photographic backdrop (perfume bottle, satin drape, florals).
 * Swaps source images at the md breakpoint via Tailwind's responsive
 * background utilities so no stretching/distortion occurs on either shape.
 * A soft parallax drift is layered on top using transform (GPU-accelerated).
 */
export default function BackgroundLayer({ reduceMotion = false }) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-blush-50 ">
      <motion.div
        className="absolute inset-[-3%] bg-center bg-no-repeat will-change-transform
          bg-[url('/mobile-bg.png')] bg-cover
          md:bg-[url('/tablet-bg.png')]  lg:bg-[url('/desktop-bg.png')]  "
        initial={{ scale: 1.04, x: 0, y: 0 }}
        animate={
          reduceMotion
            ? { scale: 1.04 }
            : { x: [0, -6, 0], y: [0, -4, 0], scale: [1.04, 1.06, 1.04] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Gentle scrim for text legibility, matches the warm palette */}
      <div className="absolute inset-0 bg-gradient-to-r from-blush-50/70 via-blush-50/25 to-transparent md:from-blush-50/80 md:via-blush-50/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/20" />
    </div>
  );
}
