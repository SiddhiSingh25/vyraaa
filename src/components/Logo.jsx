import { motion } from "framer-motion";

/**
 * Brand mark: a stylised flourish "V" above the VYRAAA wordmark.
 * Rendered fully in-code (no image asset) so it scales crisply
 * at every breakpoint and can inherit color via currentColor.
 */
export default function Logo({ className = "", markClassName = "h-10 w-10" }) {
  return (
      <img alt="VYRAAA" className="  h-12 sm:h-14 mb-1.5 w-auto object-contain" src="/logo.png"></img>
  );
}
