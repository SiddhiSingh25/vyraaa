import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider.jsx";

export default function HeroCopy({ itemVariants }) {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
    

      <div className="mt-5 sm:mt-6">
        <SectionDivider itemVariants={itemVariants} />
      </div>

      <motion.p
        variants={itemVariants}
        className="mt-4 max-w-xs text-balance text-sm font-normal leading-relaxed text-ink sm:max-w-sm sm:text-[15px] md:max-w-md md:text-base"
      >
        At VYRAAA, we believe luxury is found in thoughtful details. From
        timeless fashion to premium beauty and lifestyle essentials, every
        element is curated to create an elevated shopping experience, with
        our official launch coming soon.
      </motion.p>
    </div>
  );
}
