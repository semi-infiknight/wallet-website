"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "react-router-dom";

import team from "../constants/team";
import { AnimatePresence, motion } from "framer-motion";
import back from "../assets/back.svg";
import About from "../components/About";

import vicky from "../assets/team/vicky.png";
import abhishek from "../assets/team/abhishek.png";

const page = () => {
  const [screenWidth, setScreenWidth] = useState(0);
  const [imgHover, setImgHover] = useState(false);
  const [selectedMember, setSelectedMember] = useState("");
  const [hoverOne, setHoverOne] = useState(false);
  const [hoverTwo, setHoverTwo] = useState(false);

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

  function handleClick(event) {
    event.stopPropagation();
  }

  return (
    <motion.div
      onClick={() => {
        if (selectedMember) {
          setSelectedMember("");
          getTranslateYValue();
        }
      }}
      className="bg-gradient min-h-screen w-screen overflow-x-hidden text-white flex flex-col gap-10 items-center justify-center"
    >
      <Link to={"/"}>
        <Image
          src={back}
          className=" absolute top-[10%] left-[5%] lg:h-12 h-8 w-fit opacity-40 "
        />
      </Link>

      <div className="flex flex-col xl:flex-row items-center justify-center gap-4">
        <motion.div className="flex-grow xl:w-full w-fit grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {team.map((member, index) => (
            <div
              key={index}
              // onClick={(e) => {setSelectedMember(member.name)}}
              onClick={(e) => {
                selectedMember ? handleClick(e) : "";
                setSelectedMember(member.name);
              }}
              className="flex justify-center cursor-pointer"
            >
              <motion.div
                layout
                animate={{
                  translateY: getTranslateYValue(index, screenWidth),
                }}
                onHoverStart={() => setImgHover(true)}
                onHoverEnd={() => setImgHover(false)}
                className={`group relative shadow shadow-black bg-[#9d6cff]  w-[7em] md:w-[10em] rounded-full overflow-hidden
              ${
                selectedMember && selectedMember != member.name
                  ? "h-[7em] md:h-[10em] aspect-square"
                  : "h-[11em] md:h-[18em]"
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

        <div className=" flex  gap-4 md:mt-8 mb-4 lg:mb-4 mt-12 xl:flex-col flex-row justify-center">
          <motion.div
            onHoverStart={() => setHoverOne(true)}
            onHoverEnd={() => setHoverOne(false)}
          >
            <a
              href="https://twitter.com/vikas7491"
              target="_blank"
              className="relative cursor-pointer"
            >
              <AnimatePresence> 
                {hoverOne && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute w-fit px-4 py-2 bg-[#9d6cff] whitespace-nowrap -top-14 left-2 rounded-md"
                    >
                    UI UX Volunteer
                    <div className="absolute rotate-45 min-h-4 min-w-4 w-fit bg-[#9d6cff] rounded-sm"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Image
                src={vicky}
                className="h-20 w-20 rounded-full bg-[#9d6cff]   shadow shadow-black"
              />
            </a>
          </motion.div>

          <motion.div
            onHoverStart={() => setHoverTwo(true)}
            onHoverEnd={() => setHoverTwo(false)}
          >
            <a
              href="https://twitter.com/abhichaturved17"
              target="_blank"
              className="relative cursor-pointer"
            >
              <AnimatePresence> 
                {hoverTwo && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute w-fit px-4 py-2 bg-[#9d6cff] whitespace-nowrap -top-14 left-2 rounded-md"
                  >
                     Graphics Volunteer
                    <div className="absolute rotate-45 min-h-4 min-w-4 w-fit bg-[#9d6cff] rounded-sm"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Image
                src={abhishek}
                className="h-20 w-20 rounded-full bg-[#9d6cff]   shadow shadow-black"
              />
            </a>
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

export default page;
