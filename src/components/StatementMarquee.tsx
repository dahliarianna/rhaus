import { motion } from "framer-motion";

const row1 = [
  "scalable without losing identity",
  "powered by attention",
  "designed to scale",
  "brand-first, performance-minded",
];

const row2 = [
  "content with direction",
  "strategy over shortcuts",
  "small team, global reach",
];

const Row = ({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) => {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: 120,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {doubled.map((item, i) => (
<span
  key={`${item}-${i}`}
  className="inline-flex items-center font-display text-[5vw] sm:text-[3.5vw] lg:text-[2.5vw] lowercase tracking-tight text-black/80 dark:text-white/90 pr-[1.2em]"
>
            {item}
            <span className="text-primary ml-[1.2em]">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const StatementMarquee = () => {
  return (
    // <section className="relative py-8 md:py-10 border-y border-white/10 overflow-hidden bg-[#0d0d0d]">
    //   <div
    //     className="absolute inset-0 opacity-[0.06]"
    //     style={{
    //       backgroundImage:
    //         "radial-gradient(circle at center, rgba(255,255,255,0.9) 1px, transparent 1px)",
    //       backgroundSize: "14px 14px",
    //     }}
    //     aria-hidden
    //   />

    //   <div
    //     className="absolute inset-0"
    //     style={{
    //       background:
    //         "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.15) 38%, rgba(0,0,0,0.55) 100%)",
    //     }}
    //     aria-hidden
    //   />

    //   <div
    //     className="absolute inset-0 pointer-events-none"
    //     style={{
    //       background:
    //         "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 84%, rgba(0,0,0,0.75) 100%)",
    //     }}
    //     aria-hidden
    //   />

    //   <div className="relative space-y-4">
    //     <Row items={row1} />
    //     <Row items={row2} reverse />
    //   </div>
    // </section>
    <section className="relative py-8 md:py-10 border-y border-black/10 dark:border-white/10 overflow-hidden bg-[#f4f1ea] text-black dark:bg-[#0d0d0d] dark:text-white">
  <div
    className="absolute inset-0 opacity-[0.18] dark:opacity-[0.06]"
    style={{
      backgroundImage:
        "radial-gradient(circle at center, currentColor 1px, transparent 1px)",
      backgroundSize: "14px 14px",
    }}
    aria-hidden
  />

  <div
    className="absolute inset-0 bg-gradient-to-r from-[#f4f1ea] via-transparent to-[#f4f1ea] dark:from-black/75 dark:via-transparent dark:to-black/75 pointer-events-none"
    aria-hidden
  />

  <div className="relative space-y-4">
    <Row items={row1} />
    <Row items={row2} reverse />
  </div>
</section>
  );
};

export default StatementMarquee;

// import { motion } from "framer-motion";
// import { useState } from "react";

// const words = [
//   { text: "scalable", top: 14, left: 8, size: "text-3xl md:text-6xl", rotate: -6, opacity: "text-white/85" },
//   { text: "strategy", top: 28, left: 32, size: "text-2xl md:text-5xl", rotate: 3, opacity: "text-white/75" },
//   { text: "identity", top: 19, left: 65, size: "text-3xl md:text-7xl", rotate: 7, opacity: "text-white/90" },
//   { text: "attention", top: 52, left: 15, size: "text-2xl md:text-5xl", rotate: 4, opacity: "text-white/70" },
//   { text: "creative", top: 57, left: 38, size: "text-3xl md:text-6xl", rotate: -4, opacity: "text-white/85" },
//   { text: "growth", top: 48, left: 68, size: "text-2xl md:text-5xl", rotate: -7, opacity: "text-white/80" },
//   // { text: "direction", top: 76, left: 24, size: "text-xl md:text-4xl", rotate: 6, opacity: "text-white/60" },
//   { text: "performance", top: 78, left: 62, size: "text-2xl md:text-5xl", rotate: -2, opacity: "text-white/75" },
//   { text: "clarity", top: 10, left: 44, size: "text-xl md:text-4xl", rotate: -3, opacity: "text-white/55" },
//   { text: "editorial", top: 34, left: 84, size: "text-xl md:text-4xl", rotate: 5, opacity: "text-white/65" },
//   { text: "presence", top: 70, left: 8, size: "text-3xl md:text-7xl", rotate: 8, opacity: "text-white/85" },
//   // { text: "momentum", top: 58, left: 55, size: "text-3xl md:text-6xl", rotate: 2, opacity: "text-white/90" },
//   // { text: "presence", top: 30, left: 18, size: "text-xl md:text-4xl", rotate: 4, opacity: "text-white/50" },
//   { text: "systems", top: 87, left: 44, size: "text-lg md:text-3xl", rotate: 5, opacity: "text-white/45" },
//   { text: "culture", top: 42, left: 52, size: "text-xl md:text-5xl", rotate: 6, opacity: "text-white/60" },
//   { text: "signal", top: 12, left: 90, size: "text-lg md:text-3xl", rotate: -7, opacity: "text-white/45" },
//   { text: "visibility", top: 66, left: 81, size: "text-2xl md:text-5xl", rotate: 3, opacity: "text-white/65" },
//   { text: "direction", top: 90, left: 14, size: "text-lg md:text-3xl", rotate: -6, opacity: "text-white/45" },
//   { text: "precision", top: 42, left: 4, size: "text-xl md:text-4xl", rotate: -4, opacity: "text-white/50" },
//   { text: "resonance", top: 4, left: 62, size: "text-2xl md:text-5xl", rotate: 2, opacity: "text-white/60" },
// ];

// const StatementMarquee = () => {
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

// const getPush = (index: number) => {
//   if (hoveredIndex === null || hoveredIndex === index) {
//     return { x: 0, y: 0 };
//   }

//   const hovered = words[hoveredIndex];
//   const current = words[index];

//   const dx = current.left - hovered.left;
//   const dy = current.top - hovered.top;
//   const distance = Math.sqrt(dx * dx + dy * dy);

//   const radius = 30;

//   if (distance > radius) {
//     return { x: 0, y: 0 };
//   }

//   const strength = 1 - distance / radius;
//   const length = Math.sqrt(dx * dx + dy * dy) || 1;

//   const randomWobbleX = index % 2 === 0 ? 8 : -8;
//   const randomWobbleY = index % 3 === 0 ? -6 : 6;

//   return {
// x: (dx / length) * strength * 100 + randomWobbleX * strength,
// y: (dy / length) * strength * 80 + randomWobbleY * strength,
//   };
// };
//   return (
//     <section className="relative min-h-[440px] md:min-h-[560px] border-y border-white/10 overflow-hidden bg-[#0d0d0d]">
//       <div
//         className="absolute inset-0 opacity-[0.08]"
//         style={{
//           // backgroundImage:
//           //   "radial-gradient(circle at center, rgba(255,255,255,0.25) 1px, transparent 1px)",
//           backgroundSize: "18px 18px",
//         }}
//         aria-hidden
//       />

//       <div
//         className="absolute inset-0"
//         // style={{
//         //   background:
//         //     "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, rgba(0,0,0,0.75) 100%)",
//         // }}
//         aria-hidden
//       />

//       <div
//         className="absolute inset-0 pointer-events-none"
//         style={{
//           background:
//             "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.75) 100%)",
//         }}
//         aria-hidden
//       />

//       <div className="relative h-full min-h-[440px] md:min-h-[560px]">
//         {words.map((word, i) => {
//   const push = getPush(i);

//   return (
//     <motion.span
//       key={`${word.text}-${i}`}
//       className="absolute inline-block"
//       style={{
//         top: `${word.top}%`,
//         left: `${word.left}%`,
//         zIndex: hoveredIndex === i ? 20 : 1,
//       }}
//       initial={{ opacity: 0, y: -90 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       animate={{
//         x: push.x,
//         y: push.y,
//       }}
//       transition={{
//         x: { type: "spring", stiffness: 160, damping: 14, mass: 0.7 },
//         y: { type: "spring", stiffness: 160, damping: 14, mass: 0.7 },
//       }}
//       viewport={{ once: true, amount: 0.35 }}
//     >
//       <motion.span
//         className={`block font-display lowercase tracking-tight cursor-default select-none ${word.opacity} ${word.size}`}
//         style={{
//           rotate: word.rotate,
//           transformOrigin: "center center",
//         }}
//         animate={{
//           scale: hoveredIndex === i ? 1.3 : 1,
//         }}
//         transition={{
//           scale: {
//             duration: 0.9,
//             ease: [0.16, 1, 0.3, 1],
//           },
//         }}
//         onMouseEnter={() => setHoveredIndex(i)}
//         onMouseLeave={() => setHoveredIndex(null)}
//       >
//         {word.text}
//       </motion.span>
//     </motion.span>
//   );
// })}
//       </div>
//     </section>
//   );
// };

// export default StatementMarquee;