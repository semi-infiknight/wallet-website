import { motion } from "framer-motion";
import React, { useEffect, useRef } from "react";

const MovingEyes = ({ passingRef, mousePosition, eyeCss }) => {
  const eyeRef1 = useRef(null);

  useEffect(() => {
    passingRef.current = eyeRef1.current;
  }, [passingRef]);

  return (
    <div className={`absolute flex ${eyeCss}`}>
      <div
        ref={eyeRef1}
        className="flex justify-center items-center h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10  rounded-full bg-white eye-black-shadow"
      >
        <motion.div
          className="h-4 w-4 relative top-0 left-0 p-[2px] rounded-full bg-stone-700"
          // EYEBALL SIZE X 2.5
          // TO MOVE FROM RIGHT TO LEFT
          animate={{
            x: mousePosition.x - 36, //INCREASE TO MOVE LEFT
            y: mousePosition.y - 36, //INCREASE TO MOVE UP
          }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
        >
          <div className="h-1 w-1 bg-white rounded-full"></div>
        </motion.div>
      </div>

      <div
        className="flex justify-center items-center h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10  rounded-full bg-white eye-black-shadow"
      >
        <motion.div
          className="h-4 w-4 rounded-full bg-stone-700 p-[2px]"

          animate={{
            x: mousePosition.x - 36,
            y: mousePosition.y - 36,
          }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
        ><div className="h-1 w-1 bg-white rounded-full"></div></motion.div>
      </div>
    </div>
  );
};

export default MovingEyes;
