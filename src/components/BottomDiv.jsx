import React from "react";
import { motion } from "framer-motion";
import useSound from "use-sound";
import line from "../assets/icons/line.svg";
import Link from "next/link";
import Image from "next/image";
import swipe from "../assets/sounds/swipe.wav"
import knivesOut from "../assets/sounds/knivesOut.wav"
import { useMute } from '../app/MuteContext';

import twitter from "../assets/socials/twitter.svg";
import discord from "../assets/socials/discord.svg";
import telegram from "../assets/socials/telegram.svg";


const BottonDiv = ({ selectedFeature }) => {
  const [playSelect] = useSound(swipe, { volume: 0.25 });
  const [playKnivesOut] = useSound(knivesOut, { volume: 0.15 });
  const { isMuted } = useMute();

  const slideInBottomVariants = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: 500, opacity: 0 },
  };

  const slideOutBottomVariants = {
    hidden: { y: 500, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const links = [
    { href: "/about", label: "ABOUT", sound:  playSelect }, 
    { href: "/team", label: "TEAM", sound: playKnivesOut },
    { href: "/roadmap", label: "ROADMAP"  },
    { href: "/gaschecker", label: "GAS CHECKER"},
    { href: "https://user.getwalletx.com/", label: "USER DASHBOARD", target: "_blank" },
  ];

  return (
    <motion.div
      className={`${
        selectedFeature != "all" ? "slide-out-bottom" : "slide-in-bottom "
      } flex flex-col items-center z-10`}
      variants={selectedFeature ? slideOutBottomVariants : slideInBottomVariants}
      initial="0"
      animate="hidden"
      transition={{ duration: 0.2, ease: [0.55, 0.085, 0.68, 0.53] }}

    >
      <Image src={line} className=" w-[40vw] opacity-50" alt="state-of-art" />
                  <div className="flex gap-4 md:gap-8  w-fit p-2 mb-2">
            <a href="https://twitter.com/getwalletx" target="_blank">
              <Image
                src={twitter}
                className="h-8 w-8 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="twitter"
              />
            </a>
            <a href="https://t.me/getwalletx" target="_blank">
              <Image
                src={telegram}
                className="h-8 w-8 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="telegram"
              />
            </a>
            <a href="https://discord.gg/Mc2XAUMvGb" target="_blank">
              <Image
                src={discord}
                className="h-10 w-10 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="discord"
              />
            </a>
          </div>
      <div className="flex flex-wrap justify-center items-center gap-2 mb-4 md:mb-0">
        {links.map((link, index) => (
          <React.Fragment key={index}>
            <span className=" opacity-70 h-1 w-1 rounded-full bg-white "></span>
            <Link
              href={link.href}
              target={link.target && link.target}
              onClick={() => link.sound && !isMuted && link.sound()}
              className="text-sm font-semibold text-white opacity-70 hover:opacity-100 hover:scale-105 duration-100"
            >
              {link.label}
            </Link>
          </React.Fragment>
        ))}
        <span className="opacity-70 h-1 w-1 rounded-full bg-white "></span>
      </div>
    </motion.div>
  );
};

export default BottonDiv;