"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import team from "../constants/team";
import { motion } from "framer-motion";
import back from "../assets/back.svg";
import Link from "next/link";

const page = () => {
  const [screenWidth, setScreenWidth] = useState(0);
  const [imgHover, setImgHover] = useState(false);

  useEffect(() => {
    setScreenWidth(window.innerWidth);

    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getTranslateYValue = (index, screenWidth) => {
    if (screenWidth >= 768 && screenWidth < 1280) {
      const columnCount = 3;
      const translationValues = ["20%", "-20%"];
      const columnIndex = index % columnCount;
      return translationValues[columnIndex % 2];
    } else {
      return index % 2 === 0 ? "20%" : "-20%";
    }
  };

  return (
    <motion.div className="bg-gradient h-screen w-screen text-white flex items-center justify-center">
      <Link href={"/"}>
        <Image
          src={back}
          className=" absolute top-4 left-4 lg:h-12 h-8 w-fit"
        />
      </Link>
      <motion.div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {team.map((member, index) => (
          <div key={index} className="flex justify-center">
            <motion.div
              animate={{
                translateY: getTranslateYValue(index, screenWidth),
              }}
              onHoverStart={() => setImgHover(true)}
              onHoverEnd={() => setImgHover(false)}
              className="group relative shadow shadow-black bg-[#9d6cff] h-[11em] md:h-[18em] w-[7em] md:w-[10em] rounded-full overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-center mt-6 md:mt-12 font-semibold text-lg">
                  {member.name}
                </p>
              </motion.div>

                <Image
                animate={{duration: 1}}
                  className=" object-cover md:group-hover:scale-125 group-hover:scale-110  md:group-hover:-translate-y-4 group-hover:-translate-y-1 duration-500 transform  absolute bottom-0 rounded-b-full"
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
    </motion.div>
  );
};

export default page;
