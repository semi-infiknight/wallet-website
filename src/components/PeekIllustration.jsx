"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import gasless from "../assets/illustrations/gasless.png";
import multichain from "../assets/illustrations/multichain.png";
import dappConnection from "../assets/illustrations/dapp-connection.png";
import smartWallet from "../assets/illustrations/smart-wallets.png";
import stateOfArt from "../assets/illustrations/state-of-art.png";
import { motion, AnimatePresence, animate } from "framer-motion";

const images = [
  {
    src: gasless,
    className:
      "absolute h-16 w-16 md:h-[8em] md:w-[8em] lg:h-[10em] lg:w-[10em] rotate-[40deg] lg:ml-[-4em] lg:mr-[-3em] ml-[-1.4em]",
    entry: { translateX: -100 },
    animate: { translateX: 0 },
  },
  {
    src: multichain,
    className:
      "absolute h-20 w-20 md:h-[9em] md:w-[9em] lg:h-[11em] lg:w-[11em] bottom-[20%] rotate-[30deg] lg:ml-[-3em] md:ml-[-2em] ml-[-1.4em]",
    entry: {translateX: -100},
    animate: {translateX: 0},
  },

  {
    src: dappConnection,
    className:
      "absolute h-20 w-20 md:h-[9em] md:w-[9em] lg:h-[11em] lg:w-[11em] right-[10%] rotate-180 lg:mt-[-4em] md:mt-[-3em] mt-[-2em]",
    entry: { translateY: -100 },
    animate: { translateY: 0 },
  },
  {
    src: smartWallet,
    className:
      "absolute h-20 w-20 md:h-[9em] md:w-[9em] lg:h-[12em] lg:w-[12em] bottom-0 right-[30%] lg:mb-[-4em] md:mb-[-3em] mb-[-2em]",
    entry: { translateY: 100 },
    animate: { translateY: 0 },
  },
  {
    src: stateOfArt,
    className:
      "absolute h-20 w-20 md:h-[9em] md:w-[9em] lg:h-[12em] lg:w-[12em] bottom-0 right-0 rotate-[-10deg] lg:mr-[-3em] lg:mb-[-2em] md:mr-[-2em] md:mb-[-1.6em] mr-[-1.4em] mb-[-1.2em]",
    entry: { translateX: 100, translateY: -100 },
    animate: { translateX: 0, translateY: 0},
  },
];

const PeekIllustration = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * images.length);
      } while (newIndex === currentImageIndex);
      setCurrentImageIndex(newIndex);
    }, 10000); 

    return () => clearInterval(interval);
  }, []);

  const currentImage = images[currentImageIndex];

  return (
    <div className="h-screen w-full fixed top-0 left-0">
      <div className="relative h-full w-full">
        <AnimatePresence>
          <motion.div
            key={currentImageIndex}
            initial={currentImage.entry }
            animate={currentImage.animate}
            exit={currentImage.entry}
            transition={{type: "spring", stiffness: 300, duration: 0.5 }}
            className={currentImage.className}
          >
            <Image
              src={currentImage.src}
              alt="Illustration"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PeekIllustration;
