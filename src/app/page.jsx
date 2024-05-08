"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import useSound from "use-sound";
import Image from "next/image";
import illustrations from "./constants/illustration";

import logo from "./assets/walletx.png";
import line from "./assets/line.svg";
import twitter from "./assets/socials/twitter.svg";
import discord from "./assets/socials/discord.svg";
import telegram from "./assets/socials/telegram.svg";
import Sidebar from "./components/Sidebar";

import select from "./assets/sounds/selected.wav";
import unselect from "./assets/sounds/unselected.wav";

import dragStart from "./assets/sounds/dragStart.wav";
import dragEnd from "./assets/sounds/dragEnd.wav";
import Link from "next/link";

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState("");
  const [hovered, setHovered] = useState("");

  const [playSelect] = useSound(select, { volume: 0.25 });
  const [playUnselect] = useSound(unselect, { volume: 0.25 });

  const [playDragStart] = useSound(dragStart, { volume: 0.25 });
  const [playDragEnd] = useSound(dragEnd, { volume: 0.25 });

  const getFeatureDetails = (name) => {
    const feature = illustrations.find(
      (illustration) => illustration.name === name
    );
    return feature;
  };

  const closeBtn = () => {
    setSelectedFeature("");
  };

  const slideInTopVariants = {
    hidden: { y: -500, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const slideOutTopVariants = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: -500, opacity: 0 },
  };

  const slideInBottomVariants = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: 500, opacity: 0 },
  };

  const slideOutBottomVariants = {
    hidden: { y: 500, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div onClick={()=>{selectedFeature && setSelectedFeature(""); selectedFeature && playUnselect()}} className="min-h-screen w-screen overflow-y-hidden flex gap-4 flex-col p-4 justify-around relative items-center bg-gradient">
      <motion.div
        className=""
        variants={selectedFeature ? slideInTopVariants : slideOutTopVariants}
        initial="0"
        animate="hidden"
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image src={logo} className="h-12 w-fit" alt="WalletX" />
        <a
          href="https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh"
          target="_blank"
          className="px-6 py-1 text-white font-bold w-fit rounded btn-gradient block mx-auto text-sm mt-4"
        >
          Download Now
        </a>
      </motion.div>

      <motion.div className="flex h-min lg:flex-nowrap lg:p-0 p-4 md:p-0 flex-wrap items-center justify-center ">
        {illustrations.map((illustration, index) => (
          <motion.div
            onClick={() => {
              setSelectedFeature(illustration.name);
              selectedFeature == "" && playSelect();
            }}
            key={index}
            className={`flex flex-col items-center w-1/2 xl:w-fit mb-2  cursor-pointer
            ${selectedFeature == illustration.name && "absolute mt-[-2em]"}
            ${selectedFeature == illustration.name && illustration.imgTranslate}
            ${!selectedFeature && illustration.css}
            ${
              selectedFeature &&
              selectedFeature != illustration.name &&
              "hidden "
            }
            `}
            animate={{
              scale:
                hovered === illustration.name &&
                selectedFeature !== illustration.name
                  ? 1.1
                  : 1,

              translateY:
                selectedFeature !== illustration.name
                  ? index % 2 === 0
                    ? [5, 0]
                    : [0, 5]
                  : 0,

              transition: {
                translateY: {
                  duration: hovered !== illustration.name ? 2 : undefined,
                  repeat: hovered !== illustration.name ? Infinity : undefined,
                  repeatType:
                    hovered !== illustration.name ? "reverse" : undefined,
                  ease: hovered !== illustration.name ? "easeInOut" : undefined,
                },
              },
            }}
            onHoverStart={() => setHovered(illustration.name)}
            onHoverEnd={() => setHovered("")}
          >
            <motion.div
              animate={{
                rotate: selectedFeature ? [0, 6, -6, 6, -6, 0] : 0,
              }}
              transition={{
                duration: selectedFeature ? 6 : 0,
                repeat: selectedFeature ? Infinity : 0,
                repeatType: selectedFeature ? "loop" : "none",
                ease: selectedFeature ? "easeInOut" : "linear",
              }}
            >
              <motion.div
                className="z-60"
                animate={{
                  scale: selectedFeature === illustration.name ? 1.5 : 1,
                }}
                drag={!selectedFeature && true}
                dragConstraints={{ top: 0, bottom: 0, right: 0, left: 0 }}
                dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
                dragElastic={0.5}
                whileDrag={{ cursor: "grabbing" }}
              >
                <Image
                  src={illustration.image}
                  className={`max-h-[10rem] lg:!max-h-[15rem] md:!max-h-[11rem] lg:p-0  w-fit object-scale-down ${illustration.imgCss}`}
                  alt={illustration.name}
                  key={index}
                  style={{ userSelect: "none" }}
                  draggable="false"
                  />
              </motion.div>
            </motion.div>

            {!selectedFeature && (
              <p className="text-center text-white font-semibold pt-2 ">
                {illustration.name}
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>

      {selectedFeature && (
        <Sidebar
          name={getFeatureDetails(selectedFeature)?.name}
          about={getFeatureDetails(selectedFeature)?.about}
          closeBtn={closeBtn}
        />
      )}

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
          <a
            href="https://discord.gg/zshAZpdVtf"
            target="_blank"
            onClick={() => console.log("clicked")}
          >
            <Image src={discord} className="h-8 w-fit" alt="discord" />
          </a>
        </div>
        <div className="flex justify-center items-center gap-1 mt-4 mb-4  md:mb-0">
          <span className="h-1 w-1 rounded-full bg-white "></span>
          <Link href="/team" className="text-sm font-semibold text-white">TEAM</Link>
          <span className="h-1 w-1 rounded-full bg-white "></span>
        </div>
      </motion.div>
    </motion.div>
  );
}
