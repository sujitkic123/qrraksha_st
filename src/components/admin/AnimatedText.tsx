import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const words = [
  "Every Vehicle.",
  "Every Rider.",
  "Every Journey.",
  "Every Drive.",
  "Every Family."
];

export default function AnimatedText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={words[index]}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
         className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent"
      >
        {words[index]}
      </motion.span>
    </AnimatePresence>
  );
}