"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import roadmapData from "../../../constants/roadmap";

const Page = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center bg-black text-white overflow-x-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="h-screen w-full fixed top-0 left-0 pointer-events-none z-10"
        style={{ perspective: 600 }}
        animate={{
          rotateX: mousePosition.centerX * 20,
          rotateY: mousePosition.centerY * 20,
        }}
      >
        <motion.div
          className="absolute w-5 h-5 bg-[#9d6cff] rounded-full top-0 left-0"
          style={{
            x: mousePosition.x - 10,
            y: mousePosition.y - 10,
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
        />
      </motion.div>

      <motion.div className="w-full flex flex-col items-center pt-[10%]">
        <div>
          <p className="text-center text-3xl md:text-5xl font-semibold">
            Roadmap
          </p>
          <p className="text-center text-slate-400 mt-4 md:mt-6 text-lg md:text-lg">
            The roadmap outlines our goals and where we want to take our users.
          </p>
        </div>

        <div className="flex w-4/5 md:w-[70%] lg:w-[60%] xl:w-[50%] my-10">
          <span className="border border-white my-4 mb-10"></span>

          <div className="pl-6 flex flex-col gap-8">
            {roadmapData.map((item, index) => (
              <div key={index} className="relative">
                <span
                  className={`p-[6px] absolute rounded-full h-fit w-fit ${
                    item.complete
                      ? "-left-[39px] top-1 bg-[#9d6cff] border-8 border-[#120d1c] border-opacity-95"
                      : "-left-[32px] top-2 bg-white"
                  }`}
                ></span>
                <p className="text-xl">{item.name}</p>
                <p className="text-slate-400 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Page;
