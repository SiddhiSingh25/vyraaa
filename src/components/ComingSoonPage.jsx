import { motion } from "framer-motion";
import BackgroundLayer from "./BackgroundLayer.jsx";
import PetalField from "./PetalField.jsx";
import Header from "./Header.jsx";
import HeroCopy from "./HeroCopy.jsx";
import FeatureIcons from "./FeatureIcons.jsx";
import NotifyButton from "./NotifyButton.jsx";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.7 },
  },
};

export default function ComingSoonPage() {
  const reduceMotion = usePrefersReducedMotion();

  const handleNotifyClick = () => {
    // Placeholder hook — wire up to a real email-capture endpoint later.
    console.log("Notify Me clicked");
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <BackgroundLayer reduceMotion={reduceMotion} />
      <PetalField reduceMotion={reduceMotion} count={reduceMotion ? 0 : 8} />

      <motion.div
        initial="hidden"
        animate="show"
        variants={containerVariants}
        className="relative z-10 flex min-h-screen w-full flex-col"
      >
        <Header itemVariants={itemVariants} />

        <main className="flex flex-1 flex-col items-center px-6 pb-12 pt-8 text-center sm:px-8 md:items-start md:justify-center md:px-16 md:pb-0 md:pt-0 md:text-left lg:px-20 xl:px-28">
          <div className="w-full md:max-w-xl lg:max-w-2xl">
            <HeroCopy itemVariants={itemVariants} />

            {/* Reveals the bottle from the background photo on small screens */}
            {/* <div className="h-[26vh] w-full sm:h-[30vh] mhidden" aria-hidden="true" /> */}

            <div className="flex flex-col items-center gap-5 sm:gap-9 md:mt-10 md:items-start md:gap-10">
              <FeatureIcons itemVariants={itemVariants} />
            </div>
          </div>
        </main>
      </motion.div>
    </div>
  );
}
