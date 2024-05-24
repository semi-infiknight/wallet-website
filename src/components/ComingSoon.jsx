"use client"
import React from "react";
import { motion } from "framer-motion";

const ComingSoon = () => {
  return (
    <span className="text-5xl font-semibold text-white overflow-hidden z-10 mt-4 relative p-4 border border-white rounded-xl">
      Coming Super Soon
      <motion.div
        className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{ x: ["100%", "-100%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 1,
          ease: "linear",
        }}
      />
    </span>
  );
};

export default ComingSoon;
