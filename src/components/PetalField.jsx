import { useMemo } from "react";
import { motion } from "framer-motion";
import Petal from "./Petal.jsx";

// Deterministic pseudo-random layout so petals stay put across re-renders
// but still feel organic (varied size, position, speed, rotation).
function generatePetals(count) {
  return Array.from({ length: count }, (_, i) => {
    const seed = (i + 1) * 137.5;
    const rand = (n) => Math.abs(Math.sin(seed * n)) ;
    return {
      id: i,
      left: 4 + rand(1) * 92,
      size: 14 + rand(2) * 16,
      duration: 16 + rand(3) * 14,
      delay: rand(4) * 10,
      drift: rand(5) * 60 - 30,
      startRotate: rand(6) * 360,
    };
  });
}

export default function PetalField({ count = 7, reduceMotion = false }) {
  const petals = useMemo(() => generatePetals(count), [count]);

  if (reduceMotion) {
    // Static, gentle presence only — no motion when user prefers reduced motion.
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {petals.slice(0, 4).map((p) => (
          <Petal
            key={p.id}
            className="absolute opacity-40"
            style={{ left: `${p.left}%`, top: `${(p.id * 23) % 80}%`, width: p.size }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-[-8%] will-change-transform"
          style={{ left: `${p.left}%`, width: p.size }}
          initial={{ y: "0vh", x: 0, opacity: 0, rotate: p.startRotate }}
          animate={{
            y: "112vh",
            x: [0, p.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
            rotate: p.startRotate + 120,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
            x: { duration: p.duration, ease: "easeInOut", repeat: Infinity },
            opacity: { duration: p.duration, times: [0, 0.15, 0.85, 1], repeat: Infinity },
          }}
        >
          <Petal className="w-full" />
        </motion.div>
      ))}
    </div>
  );
}
