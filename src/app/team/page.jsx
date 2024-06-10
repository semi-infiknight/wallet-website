"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMute } from "../MuteContext";

import Image from "next/image";
import Link from "next/link";
import useSound from "use-sound";

import team from "../../constants/team";
import About from "../../components/About";

import back from "../../assets/icons/back.svg";
import mainPage from "../../assets/sounds/mainPage.wav";

import vicky from "../../assets/team/vicky.png";
import abhishek from "../../assets/team/abhishek.png";
import linkedIn from "../../assets/socials/linkedin.svg";
import twitter from "../../assets/socials/twitter.svg";

const Page = () => {
  const [screenWidth, setScreenWidth] = useState(0);
  const [selectedMember, setSelectedMember] = useState("");
  const [hoverOne, setHoverOne] = useState(false);
  const [hoverTwo, setHoverTwo] = useState(false);
  const [playBack] = useSound(mainPage, { volume: 0.25 });
  const { isMuted } = useMute();

  useEffect(() => {
    setScreenWidth(window.innerWidth);

    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    getTranslateYValue();
  }, [selectedMember]);

  const getTranslateYValue = (index, screenWidth) => {
    if (selectedMember) {
      return "0%";
    } else {
      if (screenWidth >= 768 && screenWidth < 1280) {
        const columnCount = 3;
        const translationValues = ["20%", "-20%"];
        const columnIndex = index % columnCount;
        return translationValues[columnIndex % 2];
      } else {
        return index % 2 === 0 ? "20%" : "-20%";
      }
    }
  };

  return (
    <motion.div
      onClick={() => {
        if (selectedMember) {
          setSelectedMember("");
          getTranslateYValue();
        }
      }}
      className="bg-gradient max-h-screen h-screen w-screen overflow-auto text-white flex flex-col gap-10 items-center justify-center"
    >
      <Link href={"/"}>
        <Image
          src={back}
          alt="back"
          onClick={() => {
            !isMuted && playBack();
          }}
          className=" absolute top-[10%] left-[5%] lg:h-12 h-8 w-fit opacity-40 "
        />
      </Link>

      <div className="flex flex-col xl:flex-row items-center justify-center gap-4">
        <motion.div className="flex-grow xl:w-full w-fit grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {team.map((member, index) => (
            <div
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMember(member.name);
              }}
              className="flex justify-center cursor-pointer"
            >
              <motion.div
                animate={{
                  translateY: getTranslateYValue(index, screenWidth),
                }}
                className={`group relative shadow shadow-black bg-[#9d6cff]  w-[6em] sm:w-[7em]  md:w-[10em] rounded-full overflow-hidden
              ${
                selectedMember && selectedMember != member.name
                  ? "h-[6em] sm:h-[7em] md:h-[10em] aspect-square"
                  : "h-[10em] sm:h-[11em] md:h-[18em]"
              }
              `}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity:
                      selectedMember && selectedMember != member.name ? 0 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                  z
                >
                  <p className="text-center mt-6 md:mt-12 font-semibold text-lg">
                    {member.name}
                  </p>
                </motion.div>

                <Image
                  layout
                  className={`${
                    !selectedMember &&
                    "md:group-hover:scale-125 group-hover:scale-110  md:group-hover:-translate-y-4 group-hover:-translate-y-1"
                  } 
                  object-cover  duration-500 transform  absolute bottom-0 rounded-b-full`}
                  draggable={false}
                  src={member.image}
                  alt={member.name}
                  width={192}
                  height={192}
                />
              </motion.div>
            </div>
          ))}
        </motion.div>

        <div className="flex justify-center xl:hidden overflow-x-hidden">
          <AnimatePresence>
            {selectedMember && <About name={selectedMember} />}
          </AnimatePresence>
        </div>

        <div className=" flex gap-4 mt-4 md:mt-8 mb-2 sm:mb-3 lg:mb-4  xl:flex-col flex-row justify-center">
          <motion.div
            onHoverStart={() => setHoverOne(true)}
            onHoverEnd={() => setHoverOne(false)}
          >
            <div className="relative cursor-pointer">
              <AnimatePresence>
                {hoverOne && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute w-fit px-4 py-2 bg-[#9d6cff] whitespace-nowrap -top-14 left-2 rounded-md"
                  >
                    UI UX Designer
                    <div className="absolute rotate-45 min-h-4 min-w-4 w-fit bg-[#9d6cff] rounded-sm"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Image
                src={vicky}
                className="h-20 w-20 rounded-full bg-[#9d6cff]   shadow shadow-black"
              />

              {hoverOne && (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: 1.05 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="border border-white flex items-center justify-evenly  bg-[#9d6cff] absolute top-0 left-0 h-20 w-20 rounded-full "
                  >
                    <a href="https://x.com/vikas7491" target="_blank">
                      <Image src={twitter} alt="twitter" className="h-8 w-8" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/vikas7491/"
                      target="_blank"
                    >
                      <Image
                        src={linkedIn}
                        alt="linkedIn"
                        className="h-8 w-8"
                      />
                    </a>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => setHoverTwo(true)}
            onHoverEnd={() => setHoverTwo(false)}
          >
            <div className="relative cursor-pointer">
              <AnimatePresence>
                {hoverTwo && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute w-fit px-4 py-2 bg-[#9d6cff] whitespace-nowrap -top-14 left-2 rounded-md"
                  >
                    Graphics Designer
                    <div className="absolute rotate-45 min-h-4 min-w-4 w-fit bg-[#9d6cff] rounded-sm"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Image
                src={abhishek}
                className="h-20 w-20 rounded-full bg-[#9d6cff]   shadow shadow-black"
              />

              {hoverTwo && (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: 1.05 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="border border-white flex items-center justify-evenly  bg-[#9d6cff] absolute top-0 left-0 h-20 w-20 rounded-full "
                  >
                    <a href="https://x.com/abhichaturved17" target="_blank">
                      <Image src={twitter} alt="twitter" className="h-8 w-8" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/abhishek-chaturvedi-764a1924b/"
                      target="_blank"
                    >
                      <Image
                        src={linkedIn}
                        alt="linkedIn"
                        className="h-8 w-8"
                      />
                    </a>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className=" justify-center hidden xl:flex overflow-x-hidden">
        <AnimatePresence>
          {selectedMember && <About name={selectedMember} />}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Page;
