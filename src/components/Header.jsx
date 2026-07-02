import { motion } from "framer-motion";
import Logo from "./Logo.jsx";

const NAV_ITEMS = [
  { label: "Fashion" },
  { label: "Beauty", active: true },
  { label: "Lifestyle" },
];

function NavDivider() {
  return <span className="mx-3 h-px w-6 bg-ink/25 sm:mx-4 sm:w-8" aria-hidden="true" />;
}

export default function Header({ itemVariants }) {
  return (

<motion.div className="px-4 py-5 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
       <motion.header
  initial={{ opacity: 0, y: -12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  className="flex flex-col-reverse items-center gap-1 sm:flex-row sm:justify-between sm:gap-4"
>
  {/* Logo */}
  <div className="flex items-center justify-center order-2 sm:order-1">
    <img alt="VYRAAA" className="  h-16 sm:h-20 mb-1.5 w-auto object-contain" src="/logo.png"></img>
  </div>

  {/* Categories */}
 <nav
  aria-label="Category"
  className="order-1 flex items-center justify-center gap-2 sm:order-2 sm:gap-3"
>
  <span className="eyebrow text-[10px] sm:text-[11px] font-normal tracking-[0.35em] uppercase text-[var(--color-muted)]">
    Fashion
  </span>

  <span className="hairline w-4 sm:w-8" />

  <span className="eyebrow text-[10px] sm:text-[11px] font-normal tracking-[0.35em] uppercase text-[var(--color-muted)]">
    Beauty
  </span>

  <span className="hairline w-4 sm:w-8" />

  <span className="eyebrow text-[10px] sm:text-[11px] font-normal tracking-[0.35em] uppercase text-[var(--color-muted)]">
    Lifestyle
  </span>
</nav>
</motion.header>
</motion.div>
  );
}
