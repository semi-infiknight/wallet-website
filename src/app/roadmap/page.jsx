"use client";
import React, { useRef, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import logo from "../../assets/walletx-white.png";
import Image from "next/image";
import useSound from "use-sound";
// import dialSound from "../../assets/sounds/dialTrim.wav"
import dialSound from "../../assets/sounds/dial3.wav";
import { useMute } from "../MuteContext";

const sections = [
  {
    title: "Revamped Website 1",
    description: "This is the paragraph for the explanation of the segment 1.",
    date: "May 2024",
  },
  {
    title: "Revamped Website 2",
    description: "This is the paragraph for the explanation of the segment 2.",
    date: "June 2024",
  },
  {
    title: "Revamped Website 3",
    description: "This is the paragraph for the explanation of the segment 3.",
    date: "July 2024",
  },
];

const Page = () => {
  const { scrollYProgress } = useScroll();
  const showFirst = useTransform(scrollYProgress, [0, 0.5], ["0deg", "90deg"]);
  const showSecond = useTransform(scrollYProgress, [0.5, 1], ["0deg", "90deg"]);
  const dial = useTransform(scrollYProgress, [0, 1], ["87deg", "-87deg"]);

  const refs = sections.map(() => useRef(null));
  const isInView = refs.map((ref) => useInView(ref));

  const [playdial] = useSound(dialSound, { volume: 1 });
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

  return (
    <div className="min-h-screen w-full bg-black text-white relative overflow-x-hidden ">
      <div className="fixed left-1/2 -translate-x-1/2 top-[10%] text-2xl md:text-3xl font-semibold z-50">
        WalletX Roadmap

        <div className="text-xl mt-2 md:text-2xl font-semibold z-50 flex justify-center gap-4">
        {/* <div className="fixed right-[5%] top-[10%] text-3xl font-semibold z-50 flex gap-4"> */}
          <AnimatePresence>
            {isInView[0] && (
              <motion.span
                initial={{ scale: 0.9, translateY: 10 }}
                animate={{ scale: 1, translateY: 0 }}
                exit={{ scale: 0.9, translateY: -10 }}
                transition={{ duration: 0.3 }}
              >
                May 2024
              </motion.span>
            )}
            {isInView[1] && (
              <motion.span
                initial={{ scale: 0.9, translateY: 10 }}
                animate={{ scale: 1, translateY: 0 }}
                exit={{ scale: 0.9, translateY: -10 }}
                transition={{ duration: 0.3 }}
              >
                June 2024
              </motion.span>
            )}
            {isInView[2] && (
              <motion.span
                initial={{ scale: 0.9, translateY: 10 }}
                animate={{ scale: 1, translateY: 0 }}
                exit={{ scale: 0.9, translateY: -10 }}
                transition={{ duration: 0.3 }}
              >
                July 2024
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>


      <div className="flex flex-col items-center">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            className="h-screen w-full flex justify-start px-[10%] items-center"
            style={{
              rotate:
                index === 0 ? showFirst : index === 1 ? showSecond : "0deg",
              transformOrigin: "right",
            }}
          >
            <motion.div className="w-[calc(100%-18vh)] lg:w-[calc(100%-21vh)] xl:w-[calc(100%-25vh)]" ref={refs[index]}>
              <p className="text-2xl md:text-3xl lg:text-4xl font-semibold">{section.title}</p>
              <p className="text-xl md:text-2xl lg:text-3xl text-stone-500 mt-6">
                {section.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Circle */}
      <div className="fixed top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
        <div className="h-[24vh] w-[24vh] md:h-[36vh] md:w-[36vh] lg:h-[42vh] lg:w-[42vh] xl:h-[50vh]  xl:w-[50vh] flex justify-center items-center rounded-full border-2     bg-black last-circ-shadow">
          <div className="h-[18vh] w-[18vh] md:h-[26vh] md:w-[26vh] lg:h-[30vh] lg:w-[30vh] xl:h-[35vh] xl:w-[35vh] flex justify-center items-center border-2 rounded-full bg-black last-circ-shadow relative">
            <div className="h-[12vh] w-[12vh] md:h-[16vh] md:w-[16vh] lg:h-[18vh] lg:w-[18vh] xl:h-[20vh] xl:w-[20vh] rounded-full border-2 bg-black last-circ-shadow flex items-center pl-2 relative">
              {/*red dial */}
              <span className="w-[calc(10vh-2px)] md:w-[calc(14vh-4px)] lg:w-[calc(16vh-4px)] xl:w-[18vh] right-0 absolute -translate-x-[50%] ">
                <motion.span
                  style={{ rotate: dial, transformOrigin: "right" }}
                  className="w-full flex justify-start"
                >
                  <div className="h-5 w-5 md:h-7 md:w-7  rounded-full flex justify-center items-center border dial-shadow">
                    <div className="min-h-3 min-w-3 md:min-h-4 md:min-w-4 bg-red-600 rounded-full"></div>
                  </div>
                </motion.span>
              </span>

              {/* lines */}

              <div className="w-[calc(12vh-3px)]  md:w-[calc(18vh-3px)] lg:w-[calc(21vh-3px)] xl:w-[calc(25vh-4px)] flex h-fit right-1/2  absolute ">
                <div className="w-3 md:w-5 lg:w-6 h-fit border-2 border-red-500"></div>
                <div className="w-full h-fit "></div>
              </div>

              <motion.div
                className="w-[calc(12vh-3px)]  md:w-[calc(18vh-3px)] lg:w-[calc(21vh-3px)] xl:w-[calc(25vh-4px)] flex h-fit right-1/2  absolute"
                style={{ rotate: 89, transformOrigin: "right" }}
              >
                <div className="w-3 md:w-5 lg:w-6 h-fit border-2 border-red-500"></div>
                <div className="w-full h-fit "></div>
              </motion.div>

              <motion.div
                className=" w-[calc(12vh-3px)]  md:w-[calc(18vh-3px)] lg:w-[calc(21vh-3px)] xl:w-[calc(25vh-4px)] flex h-fit right-1/2  absolute"
                style={{ rotate: -89, transformOrigin: "right" }}
              >
                <div className="w-3 md:w-5 lg:w-6 h-fit border-2 border-red-500"></div>
                <div className="w-full h-fit "></div>
              </motion.div>

              <Image src={logo} alt="WalletX" className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 object-scale-down" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
