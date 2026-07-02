import { motion } from "framer-motion";

export default function SectionDivider({ itemVariants }) {
  return (
    <div className="flex flex-col items-center">
      <motion.h1
        variants={itemVariants}
        className="text-center text-balance font-display text-[2rem] italic leading-[1.05] text-ink sm:text-6xl md:text-7xl"
      >
        Coming Soon&hellip;
      </motion.h1>

      <motion.div
        variants={itemVariants}
        className="mt-3 flex items-center justify-center gap-3"
        aria-hidden="true"
      >
        <span className="h-px w-10 bg-copper/50 sm:w-14" />

        <img
          src="https://monclair.in/cdn/shop/files/flower.svg?v=1777038143&width=48"
          alt=""
          loading="lazy"
          draggable={false}
          className="h-5 w-5 object-contain pointer-events-none select-none"
        />

        <span className="h-px w-10 bg-copper/50 sm:w-14" />
      </motion.div>
    </div>
  );
}