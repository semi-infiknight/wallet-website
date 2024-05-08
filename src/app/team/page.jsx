"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import team from "../constants/team";
import { AnimatePresence, motion } from "framer-motion";
import back from "../assets/back.svg";
import Link from "next/link";
import About from "../components/About";

const page = () => {
  const [screenWidth, setScreenWidth] = useState(0);
  const [imgHover, setImgHover] = useState(false);
  const [selectedMember, setSelectedMember] = useState("");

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
      className="bg-gradient h-screen w-screen text-white flex flex-col gap-10 items-center justify-center"
    >
      <Link href={"/"}>
        <Image
          src={back}
          className=" absolute top-[10%] left-[5%] lg:h-12 h-8 w-fit opacity-40 "
        />
      </Link>

      <motion.div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {team.map((member, index) => (
          <div
            key={index}
            // onClick={(e) => {setSelectedMember(member.name)}}
            onClick={(e) => {
              selectedMember ? handleClick(e) : "";
              setSelectedMember(member.name);
            }}
            className={` flex justify-center`}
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
                transition={{ duration: 0.3 }}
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

      <AnimatePresence>
        {selectedMember && <About name={selectedMember} />}
      </AnimatePresence>
    </motion.div>
  );
};

export default page;
