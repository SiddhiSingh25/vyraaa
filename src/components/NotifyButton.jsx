import { motion } from "framer-motion";

export default function NotifyButton({ itemVariants, onSubmit }) {
  return (
    <motion.button
      type="button"
      onClick={onSubmit}
      variants={itemVariants}
      whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(168,102,63,0.35)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22, mass: 0.6 }}
      className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-copper to-blush-500 px-9 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_8px_24px_rgba(168,102,63,0.28)] sm:px-10 sm:py-4"
    >
      Notify Me
      <motion.span
        aria-hidden="true"
        className="inline-block"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        variants={{
          rest: { x: 0 },
          hover: { x: 4 },
        }}
        initial="rest"
        whileHover="hover"
      >
        →
      </motion.span>
    </motion.button>
  );
}
