import React from "react";
import { motion } from "framer-motion";
import line from "../assets/line.svg";
import twitter from "../assets/socials/twitter.svg";
import telegram from "../assets/socials/telegram.svg";
import discord from "../assets/socials/discord.svg";
import Link from "next/link";
import Image from "next/image";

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
      <Image src={line} className=" w-[40vw]" alt="state-of-art" />
      <div className="flex gap-12 mt-4">
        <a href="https://twitter.com/getWalletX" target="_blank">
          <Image src={twitter} className="h-8 w-fit" alt="twitter" />
        </a>
        <a href="https://t.me/getWalletX" target="_blank">
          <Image src={telegram} className="h-8 w-fit" alt="telegram" />
        </a>
        <a href="https://discord.gg/zshAZpdVtf" target="_blank">
          <Image src={discord} className="h-8 w-fit" alt="discord" />
        </a>
      </div>
      <div className="flex justify-center items-center gap-2 mt-4 mb-4  md:mb-0">
        <span className="h-1 w-1 rounded-full bg-white "></span>
        <Link href="/team" className="text-sm font-semibold text-white">
          TEAM
        </Link>
        <span className="h-1 w-1 rounded-full bg-white "></span>
        <Link href="/about" className="text-sm font-semibold text-white">
          ABOUT
        </Link>
        <span className="h-1 w-1 rounded-full bg-white "></span>
        <Link href="/roadmap" className="text-sm font-semibold text-white">
          ROADMAP
        </Link>
        <span className="h-1 w-1 rounded-full bg-white "></span>
      </div>
    </motion.div>
  );
};

export default BottonDiv;
