import { motion } from "framer-motion";

interface FloatingShapesProps {
  variant?: "light" | "dark";
  className?: string;
}

const shapes = [
  { type: "cube", top: "8%", left: "6%", size: 70, duration: 14, delay: 0 },
  { type: "ring", top: "22%", left: "82%", size: 110, duration: 18, delay: 1.2 },
  { type: "sphere", top: "62%", left: "4%", size: 60, duration: 16, delay: 0.6 },
  { type: "pyramid", top: "78%", left: "78%", size: 80, duration: 20, delay: 1.8 },
  { type: "cube", top: "44%", left: "92%", size: 50, duration: 22, delay: 0.3 },
];

const Cube = ({ size }: { size: number }) => (
  <div
    className="relative"
    style={{ width: size, height: size, transformStyle: "preserve-3d" }}
  >
    {[
      { t: `rotateY(0deg) translateZ(${size / 2}px)` },
      { t: `rotateY(90deg) translateZ(${size / 2}px)` },
      { t: `rotateY(180deg) translateZ(${size / 2}px)` },
      { t: `rotateY(-90deg) translateZ(${size / 2}px)` },
      { t: `rotateX(90deg) translateZ(${size / 2}px)` },
      { t: `rotateX(-90deg) translateZ(${size / 2}px)` },
    ].map((f, i) => (
      <div
        key={i}
        className="absolute inset-0 border border-primary/40 bg-primary/[0.04]"
        style={{ transform: f.t }}
      />
    ))}
  </div>
);

const Ring = ({ size }: { size: number }) => (
  <div style={{ width: size, height: size, transformStyle: "preserve-3d" }}>
    <div
      className="absolute inset-0 rounded-full border-2 border-primary/30"
      style={{ transform: "rotateX(70deg)" }}
    />
    <div
      className="absolute inset-0 rounded-full border border-foreground/20"
      style={{ transform: "rotateY(70deg)" }}
    />
  </div>
);

const Sphere = ({ size }: { size: number }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background:
        "radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.55), hsl(var(--primary) / 0.05) 70%, transparent 75%)",
      border: "1px solid hsl(var(--primary) / 0.25)",
    }}
  />
);

const Pyramid = ({ size }: { size: number }) => (
  <div style={{ width: size, height: size, transformStyle: "preserve-3d" }}>
    {[0, 90, 180, 270].map((deg, i) => (
      <div
        key={i}
        className="absolute left-1/2 bottom-0 border-l border-r border-b border-primary/35 bg-primary/[0.05]"
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: size / 2,
          borderRightWidth: size / 2,
          borderBottomWidth: size,
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderBottomColor: "hsl(var(--primary) / 0.18)",
          transform: `translateX(-50%) rotateY(${deg}deg)`,
          transformOrigin: "center bottom",
        }}
      />
    ))}
  </div>
);

const renderShape = (type: string, size: number) => {
  switch (type) {
    case "cube":
      return <Cube size={size} />;
    case "ring":
      return <Ring size={size} />;
    case "sphere":
      return <Sphere size={size} />;
    case "pyramid":
      return <Pyramid size={size} />;
    default:
      return null;
  }
};

const FloatingShapes = ({ className = "" }: FloatingShapesProps) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ perspective: 1200 }}
    >
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: s.top,
            left: s.left,
            transformStyle: "preserve-3d",
          }}
          animate={{
            y: [0, -25, 0, 20, 0],
            rotateX: [0, 360],
            rotateY: [0, 360],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {renderShape(s.type, s.size)}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingShapes;
