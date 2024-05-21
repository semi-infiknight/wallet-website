"use client"
import React from "react";
import RoadmapTask from "../../components/RoadmapTask";
import { motion, useScroll, useSpring } from "framer-motion"


const page = () => {

  return (
    <motion.div className="min-h-screen w-full flex justify-center font-semibold bg-gradient text-white">
      <div className=" w-[90%] md:w-4/5 lg:w-[70%] my-[10%] mx-auto text-justify text-base md:text-lg ">
        <p className="text-2xl md:text-5xl font-semibold text-center mb-4 md:mb-6 lg:mb-8">
          Roadmap
        </p>

        <div className="w-full flex">
          <div className="w-full hidden sm:flex flex-col gap-[8vh]">
            <RoadmapTask at={"left"} />
            <RoadmapTask at={"left"} />
            <RoadmapTask at={"left"} />
            <RoadmapTask at={"left"} />
          </div>
          <span className=" border-8 rounded-full border-white"></span>
          <div className="w-full hidden sm:flex flex-col gap-[8vh] mt-[8vh]">
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
          </div>

          {/* FOR THE MOBILE VERSION  */}
          <div className="sm:hidden w-full flex flex-col gap-[8vh]">
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
            <RoadmapTask at={"right"} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default page;
