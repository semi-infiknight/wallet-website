"use client";
import React, { useRef, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useElementScroll,
  useInView,
  useTransform,
} from "framer-motion";
import { useMute } from "../MuteContext";
import Image from "next/image";
import useSound from "use-sound";
import logo from "../../assets/walletx-white.png";
import logofull from "../../assets/logo.png";
import dialSound from "../../assets/sounds/dial3.wav";
import roadmapData from "../../constants/roadmap";

const Page = () => {
  const targetDivRef = useRef(null);
  const { scrollYProgress } = useElementScroll(targetDivRef);

  const dial = useTransform(scrollYProgress, [0, 1], [90, -90]);

  const refs = roadmapData.map(() => useRef(null));
  const isInView = refs.map((ref) => useInView(ref));

  const [playdial] = useSound(dialSound, { volume: 0.05 });
  const { isMuted } = useMute();

  const [rotationTimeout, setRotationTimeout] = useState(null);

  const prevDial = useRef(dial.get());

  useEffect(() => {
    const handleRotation = () => {
      if (!isMuted) {
        // playdial();
      }
      clearTimeout(rotationTimeout);
      const timeout = setTimeout(() => {}, 500);
      setRotationTimeout(timeout);
    };

    const unsubscribe = dial.onChange((newDial) => {
      if (newDial !== prevDial.current) {
        handleRotation();
        prevDial.current = newDial;
      }
    });

    return unsubscribe;
  }, [dial, isMuted, rotationTimeout]);

  const lines = [
    90, 80, 70, 60, 50, 40, 30, 20, 10, 0, -10, -20, -30, -40, -50, -60, -70,
    -80, -90,
  ];

  return (
    <div className="min-h-screen w-full bg-black text-white bg-black">
      <div className="fixed left-1/2 md:left-0 -translate-x-1/2 md:ml-[10%] md:-translate-x-[0] md:top-[10%] top-[2%]">
        <Image src={logofull} alt="WalletX" className="h-[2rem] md:h-[2.25rem] w-fit"/>
        
      </div>

      <div className="fixed left-1/2 -translate-x-1/2 top-[10%] text-2xl md:text-5xl font-semibold z-50">ROADMAP
      <div className="w-full mt-3">
        <div className="w-[30%] mx-auto flex justify-between">

        <div className="h-2 w-2 rounded-full bg-white"></div>
        <div className="h-2 w-2 rounded-full bg-white"></div>
        <div className="h-2 w-2 rounded-full bg-white"></div>
        </div>
        
        </div>
      </div>

      <div className="fixed ml-[10%] bottom-[10%] md:text-2xl font-semibold z-50 lg:hidden flex justify-center gap-4">
        <AnimatePresence initial={false} mode="wait">
          {roadmapData.map(
            (work, index) =>
              isInView[index] && (
                <motion.span
                  key={index}
                  initial={{ scale: 0.9, translateY: 10, opacity: 0 }}
                  animate={{ scale: 1, translateY: 0, opacity: 1 }}
                  exit={{ scale: 0.9, translateY: -10, opacity: 0 }}
                  transition={{ duration: 0.2, delay: 0.2 }}
                  className="whitespace-nowrap"
                >
                  {work.date}
                </motion.span>
              )
          )}
        </AnimatePresence>
      </div>

      <div
        ref={targetDivRef}
        className="flex flex-col items-center scrollSnapContainer h-screen overflow-y-auto relative"
      >
        {roadmapData.map((work, index) => (
          <motion.div
            key={index}
            className="min-h-screen w-full flex justify-start px-[10%] items-center scrollSnapChild"
          >
            <motion.div
              className="w-[calc(100%-9vh)] md:w-[calc(100%-14vh)] lg:w-[60%] xl:w-[50%]"
              ref={refs[index]}
            >
              <p className="text-2xl md:text-3xl lg:text-4xl font-semibold">
                {work.title}
              </p>
              <p className="text-xl md:text-2xl lg:text-3xl text-stone-500 mt-6">
                {work.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Circle */}
      <div className="fixed top-1/2 right-0 translate-x-[35%] -translate-y-1/2 ">
        <div className="absolute left-[-30vh] hidden lg:flex top-1/2 -translate-y-1/2 text-xl md:text-2xl font-semibold z-50 justify-center gap-4">
          <AnimatePresence initial={false} mode="wait">
            {roadmapData.map(
              (work, index) =>
                isInView[index] && (
                  <motion.span
                    key={index}
                    initial={{ scale: 0.9, translateY: 10, opacity: 0 }}
                    animate={{ scale: 1, translateY: 0, opacity: 1 }}
                    exit={{ scale: 0.9, translateY: -10, opacity: 0 }}
                    transition={{ duration: 0.2, delay: 0.2 }}
                    className="whitespace-nowrap"
                  >
                    {work.date}
                  </motion.span>
                )
            )}
          </AnimatePresence>
        </div>

        <div className="h-[18vh] w-[18vh] md:h-[28vh] md:w-[28vh] lg:h-[32vh] lg:w-[32vh] xl:h-[38vh] xl:w-[38vh] flex justify-center items-center rounded-full knob-surround  relative">
          <div className="h-[12vh] w-[12vh] md:h-[16vh] md:w-[16vh] lg:h-[18vh] lg:w-[18vh] xl:h-[20vh] xl:w-[20vh] rounded-full bg-[#181818] flex justify-center items-center relative">
            {/*blue dial */}
            <span className="w-[8vh] md:w-[12vh] lg:w-[14vh] xl:w-[calc(16vh-0px)] right-3 absolute -translate-x-[50%] ">
              <motion.span
                style={{ rotate: dial, transformOrigin: "right" }}
                className="w-full flex justify-start"
              >
                <div className="min-h-1 min-w-1 md:min-h-3 md:min-w-3 lg:min-h-4 lg:min-w-4 dot rounded-full "></div>
              </motion.span>
            </span>

            {/* lines */}
            {lines.map((angle, index) => (
              <motion.div
                key={index}
                className="w-[calc(11vh-3px)] md:w-[calc(17vh+4px)] lg:w-[calc(20vh-3px)] xl:w-[calc(23vh-3px)] flex h-fit right-1/2 absolute"
                style={{ rotate: `${angle}deg`, transformOrigin: "right" }}
              >
                <div className="w-3 md:w-5 lg:w-6 h-fit border-2 border-[#434343]"></div>
                <div className="w-full h-fit"></div>
              </motion.div>
            ))}

            <Image
              src={logo}
              alt="WalletX"
              className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 ml-[-1em] object-scale-down"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
