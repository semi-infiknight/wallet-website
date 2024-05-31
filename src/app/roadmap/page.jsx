"use client";
import React, { useRef, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { useMute } from "../MuteContext";
import Image from "next/image";
import useSound from "use-sound";
import logo from "../../assets/walletx-white.png";
import dialSound from "../../assets/sounds/dial3.wav";
import roadmapData from "../../constants/roadmap";

const Page = () => {
  const { scrollYProgress } = useScroll();
  const showFirst = useTransform(scrollYProgress, [0, 0.5], ["0deg", "90deg"]);
  const showSecond = useTransform(scrollYProgress, [0.5, 1], ["0deg", "90deg"]);

  const dial = useTransform(scrollYProgress, [0, 1], [86, -87]);

  const refs = roadmapData.map(() => useRef(null));
  const isInView = refs.map((ref) => useInView(ref));

  const [playdial] = useSound(dialSound, { volume: 0.75 });
  const { isMuted } = useMute();

  const [rotationTimeout, setRotationTimeout] = useState(null);

  const prevDial = useRef(dial.get());

  useEffect(() => {
    const handleRotation = () => {
      if (!isMuted) {
        playdial();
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
  }, [dial, isMuted, playdial, rotationTimeout]);

  const lines = [
    89, 80, 70, 60, 50, 40, 30, 20, 10, 0, -10, -20, -30, -40, -50, -60, -70,
    -80, -89,
  ];

  return (
    <div className="min-h-screen w-full bg-black text-white relative overflow-x-hidden ">
      <div className="fixed left-1/2 -translate-x-1/2 top-[10%] text-2xl md:text-3xl font-semibold z-50">
        WalletX Roadmap
        <div className="text-xl mt-2 md:text-2xl font-semibold z-50 flex justify-center gap-4">
          {/* <div className="fixed right-[5%] top-[10%] text-3xl font-semibold z-50 flex gap-4"> */}
          <AnimatePresence initial={false} mode="wait">
            {roadmapData.map(
              (work, index) =>
                isInView[index] && (
                  <motion.span
                    key={index}
                    initial={{ scale: 0.9, translateY: 10, opacity: 0 }}
                    animate={{ scale: 1, translateY: 0, opacity: 1 }}
                    exit={{ scale: 0.9, translateY: -10, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    {work.date}
                  </motion.span>
                )
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col items-center">
        {roadmapData.map((work, index) => (
          <motion.div
            key={index}
            className="h-screen w-full flex justify-start px-[10%] items-center"
            style={{
              rotate:
                index === 0 ? showFirst : index === 1 ? showSecond : "0deg",
              transformOrigin: "right",
            }}
          >
            <motion.div
              className="w-[calc(100%-18vh)] lg:w-[calc(100%-21vh)] xl:w-[calc(100%-25vh)]"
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

      <div className="fixed top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
        {/* <div className="fixed top-0 right-1/2 translate-x-1/2  -translate-y-1/2  rotate-[270deg]"> */}
        <div className="h-[18vh] w-[18vh] md:h-[26vh] md:w-[26vh] lg:h-[30vh] lg:w-[30vh] xl:h-[35vh] xl:w-[35vh] flex justify-center items-center rounded-full knob-surround  relative">
          <div className="h-[12vh] w-[12vh] md:h-[16vh] md:w-[16vh] lg:h-[18vh] lg:w-[18vh] xl:h-[20vh] xl:w-[20vh] rounded-full bg-[#181818] flex items-center pl-2 relative">
            {/*red dial */}
            <span className="w-[9vh] md:w-[13vh] lg:w-[15vh] xl:w-[calc(17vh-0px)] right-0 absolute -translate-x-[50%] ">
              <motion.span
                style={{ rotate: dial, transformOrigin: "right" }}
                className="w-full flex justify-start"
              >
                <div className=" rounded-full">
                  <div className="min-h-4 min-w-4 md:min-h-5 md:min-w-5 dot rounded-full "></div>
                </div>
              </motion.span>
            </span>

            {/* lines */}

            {lines.map((angle, index) => (
              <motion.div
                key={index}
                className="w-[calc(11vh-3px)] md:w-[calc(15vh+4px)] lg:w-[calc(18vh-3px)] xl:w-[calc(21vh-3px)] flex h-fit right-1/2 absolute"
                style={{ rotate: `${angle}deg`, transformOrigin: "right" }}
              >
                <div className="w-3 md:w-5 lg:w-6 h-fit border-2 border-[#434343]"></div>
                <div className="w-full h-fit"></div>
              </motion.div>
            ))}

            <Image
              src={logo}
              alt="WalletX"
              className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 object-scale-down"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
