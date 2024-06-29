"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import logo from "../../assets/walletx-white.png";
import logofull from "../../assets/logo.png"; 
import roadmapData from "../../constants/roadmap";
import telegram from "../../assets/socials/telegram-black.svg";
import back from "../../assets/icons/back.svg";
import Link from "next/link";

const Page = () => {
  const targetDivRef = useRef(null);
  const { scrollYProgress } = useScroll({ container: targetDivRef });
  const dial = useTransform(scrollYProgress, [0, 1], [90, -90]);

  const lines = Array.from({ length: 19 }, (_, i) => 90 - i * 10);

  const telegramMsg = [
    {
      point: "Want to know more about ",
      subpoint: ["Roadmap ?", "WalletX ?", "Team ?"],
    },
    {
      point: "Get on our Telegram right now!",
    },
    {
      point: "Or you will MISS OUT :(",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSubIndex, setCurrentSubIndex] = useState(0);
  const [isSubpointVisible, setIsSubpointVisible] = useState(false);

  const currentMessage = telegramMsg[currentIndex];
  const hasSubpoints =
    currentMessage.subpoint && currentMessage.subpoint.length > 0;

  useEffect(() => {
    let timeout;
    if (hasSubpoints) {
      if (isSubpointVisible) {
        timeout = setTimeout(() => {
          if (currentSubIndex < currentMessage.subpoint.length - 1) {
            setCurrentSubIndex(currentSubIndex + 1);
          } else {
            setCurrentSubIndex(0);
            setIsSubpointVisible(false);
            setCurrentIndex((currentIndex + 1) % telegramMsg.length);
          }
        }, 2000);
      } else {
        setIsSubpointVisible(true);
      }
    } else {
      timeout = setTimeout(() => {
        setCurrentIndex((currentIndex + 1) % telegramMsg.length);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [currentIndex, currentSubIndex, isSubpointVisible, hasSubpoints]);

  return (
    <div className="h-screen w-full bg-black text-white flex flex-col justify-between ">
      <div className="flex w-full bg-black justify-between  items-center p-4 md:p-6 z-10">
        <Link href="/">
          <Image
            src={back}
            alt="back"
            className="h-[1.5rem] md:h-[2rem] lg:h-[3em] w-fit opacity-60"
          />
        </Link>
        <div className="text-xl md:text-2xl lg:text-4xl">
          ROADMAP
          <div className="w-full">
            <div className="w-[30%] mx-auto flex justify-between mt-2">
              <div className="h-1 w-1 rounded-full bg-white"></div>
              <div className="h-1 w-1 rounded-full bg-white"></div>
              <div className="h-1 w-1 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
        <div className="">
          <Image
            src={logofull}
            alt="WalletX"
            className="h-[1.5rem] md:h-[2rem] lg:h-[3em] w-fit md:block hidden"
          />
        </div>
      </div>

      <div
        ref={targetDivRef}
        className=" flex flex-col roadmap-shadow overflow-y-auto  relative  my-10 h-fit w-[70%] ml-[10%] rounded-3xl shadow-xl  hide-scrollbar border"
      >
        <div className=" sticky top-0 left-0 w-full min-h-[10%] bg-red-500 fade-effect"></div>
        {roadmapData.map((work, index) => (
          <motion.div
            key={index}
            className="flex px-[5%] py-8 justify-start items-center"
          >
            <div className="w-full">
              <div className="flex justify-between w-full text-xl md:text-2xl lg:text-3xl font-semibold">
                {work.title}
                <span className="text-base text-right font-thin">
                  {work.date}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="sticky bottom-0 left-0 w-full min-h-[10%] bg-red-500 fade-effect-reverse"></div>
      </div>

      <motion.div className="mb-[2%] text-center">
        <motion.p
          key={currentIndex}
          initial={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateX: 0 }}
          exit={{ opacity: 0, translateY: -10 }}
          transition={{ duration: 0.5 }}
          className="text-lg md:text-xl mb-6 whitespace-nowrap"
        >
          {currentMessage.point}

          {isSubpointVisible && hasSubpoints && (
            <motion.span
              className=""
              key={currentMessage.subpoint[currentSubIndex]}
              initial={{
                opacity: currentSubIndex == 0 ? 1 : 0,
                translateY: currentSubIndex == 0 ? 0 : 10,
              }}
              animate={{ opacity: 1, translateX: 0 }}
              exit={{ opacity: 0, translateY: -10 }}
              transition={{ duration: 0.5 }}
            >
              {currentMessage.subpoint[currentSubIndex]}
            </motion.span>
          )}
        </motion.p>

        <a
          href="https://t.me/getwalletx"
          target="_blank"
          className=" text-lg md:text-lg  flex justify-center items-center gap-2 bg-white text-black w-fit mx-auto rounded-xl p-2 px-4"
        >
          Join Our Telegram
          <Image
            src={telegram}
            className="h-6 w-6 md:h-8 md:w-8 hover:scale-110 duration-200"
            alt="telegram"
          />
        </a>
      </motion.div>

      {/* DIAL */}
      <div className="fixed top-1/2 right-0 translate-x-[35%] -translate-y-1/2">
        <div className="h-[18vh] w-[18vh] md:h-[28vh] md:w-[28vh] lg:h-[32vh] lg:w-[32vh] xl:h-[38vh] xl:w-[38vh] flex justify-center items-center rounded-full knob-surround relative">
          <div className="h-[12vh] w-[12vh] md:h-[16vh] md:w-[16vh] lg:h-[18vh] lg:w-[18vh] xl:h-[20vh] xl:w-[20vh] rounded-full bg-[#181818] flex justify-center items-center relative">
            <span className="w-[8vh] md:w-[12vh] lg:w-[14vh] xl:w-[calc(16vh-0px)] right-3 absolute -translate-x-[50%]">
              <motion.span
                style={{ rotate: dial, transformOrigin: "right" }}
                className="w-full flex justify-start"
              >
                <div className="min-h-1 min-w-1 md:min-h-3 md:min-w-3 lg:min-h-4 lg:min-w-4 dot rounded-full"></div>
              </motion.span>
            </span>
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
