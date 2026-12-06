import { motion, useReducedMotion } from "framer-motion";

const PETALS = [
  { left: "8%", top: "14%", size: 30, delay: 0, duration: 20, rotate: -12 },
  { left: "22%", top: "62%", size: 20, delay: 2.5, duration: 26, rotate: 24 },
  { left: "46%", top: "24%", size: 16, delay: 1.2, duration: 22, rotate: 8 },
  { left: "68%", top: "70%", size: 26, delay: 3.4, duration: 28, rotate: -20 },
  { left: "84%", top: "30%", size: 18, delay: 0.8, duration: 24, rotate: 14 },
  { left: "58%", top: "8%", size: 22, delay: 4.2, duration: 30, rotate: -6 },
];

export default function Petals({ tone = "ivory" }) {
  const reduce = useReducedMotion();
  const fill = tone === "ivory" ? "#FBF7F5" : "#5E2F3F";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((petal) => (
        <motion.svg
          key={`${petal.left}-${petal.top}`}
          viewBox="0 0 24 24"
          width={petal.size}
          height={petal.size}
          style={{ left: petal.left, top: petal.top, position: "absolute", rotate: petal.rotate }}
          animate={reduce ? {} : { y: [0, -22, 0], x: [0, 14, 0], rotate: [0, 12, 0] }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path d="M12 0C18.5 6.4 24 12.2 12 24C0 12.2 5.5 6.4 12 0Z" fill={fill} opacity="0.16" />
        </motion.svg>
      ))}
    </div>
  );
}