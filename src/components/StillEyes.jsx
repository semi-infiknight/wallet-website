import { motion } from "framer-motion";
import React from "react";

const StillEyes = ({eyeCss, eyeBall}) => {

  return (
    <div className={`absolute flex ${eyeCss}`}>
      <div
        className={`flex justify-center items-center h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10 rounded-full bg-white eye-black-shadow ${eyeBall} `}
      >
        <motion.div
          className="h-4 w-4 relative top-0 left-0 p-[2px] rounded-full bg-stone-700"
        >
          <div className="h-1 w-1 bg-white rounded-full"></div>
        </motion.div>
      </div>

      <div
        className={`flex justify-center items-center h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10  rounded-full bg-white eye-black-shadow ${eyeBall} `}
      >
        <motion.div
          className="h-4 w-4 rounded-full bg-stone-700 p-[2px]"
        ><div className="h-1 w-1 bg-white rounded-full"></div></motion.div>
      </div>
    </div>
  );
};

export default StillEyes;
