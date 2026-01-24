import { motion } from "framer-motion";

interface AnimatedCharacterProps {
  className?: string;
  variant?: "blob" | "eye" | "star" | "spiral";
}

const AnimatedCharacter = ({ className = "", variant = "blob" }: AnimatedCharacterProps) => {
  if (variant === "eye") {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={className}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Eye outline */}
        <motion.ellipse
          cx="50"
          cy="50"
          rx="45"
          ry="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        {/* Iris */}
        <motion.circle
          cx="50"
          cy="50"
          r="20"
          fill="currentColor"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        />
        {/* Pupil */}
        <motion.circle
          cx="50"
          cy="50"
          r="8"
          fill="hsl(var(--background))"
          animate={{ 
            cx: [50, 55, 45, 50],
            cy: [50, 45, 55, 50]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Highlight */}
        <motion.circle
          cx="42"
          cy="42"
          r="4"
          fill="hsl(var(--background))"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        />
      </motion.svg>
    );
  }

  if (variant === "star") {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={className}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[0, 45, 90, 135].map((rotation, i) => (
          <motion.line
            key={i}
            x1="50"
            y1="10"
            x2="50"
            y2="90"
            stroke="currentColor"
            strokeWidth="2"
            transform={`rotate(${rotation} 50 50)`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          />
        ))}
        <motion.circle
          cx="50"
          cy="50"
          r="8"
          fill="currentColor"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>
    );
  }

  if (variant === "spiral") {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={className}
      >
        <motion.path
          d="M50 50 C50 40, 60 40, 60 50 C60 60, 40 60, 40 50 C40 30, 70 30, 70 50 C70 70, 30 70, 30 50 C30 20, 80 20, 80 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </motion.svg>
    );
  }

  // Default blob
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={className}
    >
      <motion.path
        fill="currentColor"
        animate={{
          d: [
            "M44.7,-76.4C58.8,-69.2,71.8,-58.7,79.6,-45.2C87.4,-31.7,90,-15.1,88.5,-0.9C87,13.4,81.4,26.8,73.2,38.3C65,49.8,54.2,59.4,42,67.8C29.8,76.2,16.2,83.4,0.9,81.9C-14.4,80.4,-28.8,70.2,-42.7,61.1C-56.6,52,-70,44,-77.8,31.9C-85.6,19.8,-87.8,3.6,-84.5,-11.1C-81.2,-25.8,-72.4,-39,-61.2,-48.4C-50,-57.8,-36.4,-63.4,-23.2,-71.3C-10,-79.2,2.8,-89.4,17.4,-91.2C32,-93,48,-84.8,44.7,-76.4Z",
            "M47.7,-79.8C62.3,-72.3,75.1,-60.4,82.2,-45.9C89.3,-31.4,90.7,-14.3,87.4,-0.8C84.1,12.7,76.1,23.4,67.6,33.7C59.1,44,50.1,53.9,39.2,62.5C28.3,71.1,15.5,78.4,0.5,77.5C-14.5,76.6,-31.8,67.5,-45.3,56.5C-58.8,45.5,-68.5,32.6,-74.7,17.9C-80.9,3.2,-83.6,-13.3,-79.4,-28.1C-75.2,-42.9,-64.1,-56,-50.5,-64C-36.9,-72,-20.9,-74.9,-4.3,-68.6C12.3,-62.3,33.1,-87.3,47.7,-79.8Z",
            "M44.7,-76.4C58.8,-69.2,71.8,-58.7,79.6,-45.2C87.4,-31.7,90,-15.1,88.5,-0.9C87,13.4,81.4,26.8,73.2,38.3C65,49.8,54.2,59.4,42,67.8C29.8,76.2,16.2,83.4,0.9,81.9C-14.4,80.4,-28.8,70.2,-42.7,61.1C-56.6,52,-70,44,-77.8,31.9C-85.6,19.8,-87.8,3.6,-84.5,-11.1C-81.2,-25.8,-72.4,-39,-61.2,-48.4C-50,-57.8,-36.4,-63.4,-23.2,-71.3C-10,-79.2,2.8,-89.4,17.4,-91.2C32,-93,48,-84.8,44.7,-76.4Z"
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.svg>
  );
};

export default AnimatedCharacter;
