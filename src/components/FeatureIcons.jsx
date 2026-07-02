// import { motion } from "framer-motion";

// const FEATURES = [
//   {
//     label: "Exclusive Offers",
//     icon: (
//       <path
//         d="M4 9h16v3H4V9Zm1 3h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8Zm6-3V6a2 2 0 1 0-2 2h2Zm0 0V6a2 2 0 1 1 2 2h-2Z"
//         stroke="currentColor"
//         strokeWidth="1.3"
//         strokeLinejoin="round"
//         fill="none"
//       />
//     ),
//   },
//   {
//     label: "Luxury Curated",
//     icon: (
//       <path
//         d="M7 4h10l4 5-9 11L3 9l4-5Zm-2.5 5h15.5M9 4l3 5 3-5M12 9l-2.4 11M12 9l2.4 11"
//         stroke="currentColor"
//         strokeWidth="1.3"
//         strokeLinejoin="round"
//         strokeLinecap="round"
//         fill="none"
//       />
//     ),
//   },
//   {
//     label: "Early Access",
//     icon: (
//       <path
//         d="M12 4a5 5 0 0 1 5 5v3l1.6 3.2a1 1 0 0 1-.9 1.4H6.3a1 1 0 0 1-.9-1.4L7 12V9a5 5 0 0 1 5-5Zm-2 14a2 2 0 0 0 4 0"
//         stroke="currentColor"
//         strokeWidth="1.3"
//         strokeLinejoin="round"
//         strokeLinecap="round"
//         fill="none"
//       />
//     ),
//   },
// ];

// export default function FeatureIcons({ itemVariants }) {
//   return (
//     <motion.ul
//       variants={itemVariants}
//       className="flex items-start justify-center gap-8 sm:gap-10 md:justify-start md:gap-12"
//     >
//       {FEATURES.map((feature) => (
//         <li key={feature.label} className="flex flex-col items-center gap-2.5 md:items-start">
//           <span className="relative flex h-14 w-14 items-center justify-center rounded-full text-copper sm:h-16 sm:w-16">
//             <span className="absolute inset-0 rounded-full bg-white/70 shadow-[0_4px_18px_rgba(185,122,78,0.18)] animate-glow" />
//             <svg viewBox="0 0 24 24" className="relative h-6 w-6 sm:h-7 sm:w-7">
//               {feature.icon}
//             </svg>
//           </span>
//           <span className="max-w-[6.5rem] text-center text-[11px] font-light text-ink/70 sm:text-xs md:text-left">
//             {feature.label}
//           </span>
//         </li>
//       ))}
//     </motion.ul>
//   );
// }


import { motion } from "framer-motion";
import { LuGift, LuBellRing } from "react-icons/lu";
import { PiDiamondLight } from "react-icons/pi";

const FEATURES = [
  {
    label: "Exclusive Offers",
    icon: LuGift,
  },
  {
    label: "Luxury Curated",
    icon: PiDiamondLight,
  },
  {
    label: "Early Access",
    icon: LuBellRing,
  },
];

export default function FeatureIcons({ itemVariants }) {
  return (
  <motion.ul
  variants={itemVariants}
  className="flex items-start justify-center gap-5 sm:gap-8 md:justify-start md:gap-12"
>
  {FEATURES.map((feature) => {
    const Icon = feature.icon;

    return (
      <li
        key={feature.label}
        className="flex flex-col items-center gap-2 sm:gap-3 md:items-start"
      >
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full sm:h-14 sm:w-14 md:h-16 md:w-16">
          {/* Glow */}
          <span className="absolute inset-0 rounded-full bg-white/70 shadow-[0_6px_22px_rgba(185,122,78,0.16)] animate-glow" />

          {/* Soft Ring */}
          <span className="absolute inset-0 rounded-full border border-copper/10" />

          {/* Icon */}
          <Icon className="relative z-10 h-5 w-5 text-copper sm:h-6 sm:w-6 md:h-7 md:w-7" />
        </span>

        <span className="max-w-[4.8rem] sm:max-w-[6rem] md:max-w-[7rem] text-center text-[9px] sm:text-[11px] md:text-xs font-light tracking-[0.08em] sm:tracking-[0.15em] uppercase leading-tight text-ink/70 md:text-left">
          {feature.label}
        </span>
      </li>
    );
  })}
</motion.ul>
  );
}