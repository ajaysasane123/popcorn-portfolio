"use client";

import { motion } from "framer-motion";

export default function PopcornAnimation() {
  return (
    <div className="flex justify-center mt-10">
      <motion.img
        src="/images/popcorn.png"
        alt="Popcorn"
        className="w-32 h-32"
        animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      />
    </div>
  );
}
