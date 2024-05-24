"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const RoadmapTask = ({ at }) => {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ translateX: at == "left" ? -50 : 50, opacity: 0 }}
      animate={{
        translateX: isInView ? 0 : at == "left" ? -50 : 50,
        opacity: isInView ? 1 : 0,
      }}
      transition={{ duration: 1 }}
      className={at == "left" ? "flex " : "flex flex-row-reverse"}
    >
      <div className=" p-3 md:p-4 border rounded-lg flex-grow bg-white bg-opacity-40 backdrop:blur  ">
        <div className="flex text-base mb-2 text-stone-300">
          <p className="flex-grow">APRIL 2024</p>
          <p>Priority 1</p>
        </div>
        <p>10+ Compatible EVMs and L2s</p>
        <p className="text-sm text-slate-300  rounded-lg">
          fsfasdfasdfasdf asdf asd f asdf asd f sdf asd fa sdf asd fasd f asdf
          asd fasd fa sdfasd fa sdf asdf asd f asdf asdf asd fas df asd fasd f
          asdf sad fadfa sdf sad fasd f asdfasd fsa df adf asd fas dfasf asd f
          sdf asdf asdf asd fa sdf asfasdf asdf asdfa
        </p>
      </div>

      <div className="flex items-center w-[30%] md:w-[35%] min-w-4">
        <span className="border-2 w-full"></span>
      </div>
    </motion.div>
  );
};

export default RoadmapTask;
