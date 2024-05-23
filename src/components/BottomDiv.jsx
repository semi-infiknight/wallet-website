import React from "react";
import { motion } from "framer-motion";
import line from "../assets/line.svg";
import Link from "next/link";
import Image from "next/image";
import logo from "../assets/walletx.png"

const BottonDiv = ({ selectedFeature }) => {
  const slideInBottomVariants = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: 500, opacity: 0 },
  };

  const slideOutBottomVariants = {
    hidden: { y: 500, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div
      className={`${
        selectedFeature != "all" ? "slide-out-bottom" : "slide-in-bottom "
      } flex flex-col items-center z-10`}
      variants={
        selectedFeature ? slideOutBottomVariants : slideInBottomVariants
      }
      initial="0"
      animate="hidden"
      transition={{ duration: 0.3, ease: [0.55, 0.085, 0.68, 0.53] }}
    >
      <Image src={line} className=" w-[40vw] opacity-50 mb-4" alt="state-of-art" />
      <div className="flex justify-center items-center gap-2 mb-4  md:mb-0">
        <span className=" opacity-70 h-1 w-1 rounded-full bg-white "></span>
        <Link href="/about" className=" text-sm font-semibold text-white opacity-70 hover:opacity-100">
          ABOUT
        </Link>
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
        <Link href="/roadmap" className="text-sm font-semibold text-white opacity-70 hover:opacity-100">
          ROADMAP
        </Link>
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
        <Link href="/whitepaper" className="text-sm font-semibold text-white opacity-70 hover:opacity-100">
          WHITEPAPER
        </Link>
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
        <Link href="/wax" className="text-sm font-semibold text-white opacity-70 hover:opacity-100">
          WAX$
        </Link>
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
        <Link href="/team" className="text-sm font-semibold text-white opacity-70 hover:opacity-100">
          TEAM
        </Link>
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
      </div>
    </motion.div>
  );
};

export default BottonDiv;
