import { motion } from "framer-motion";
import React, { useState, useRef } from "react";

const Eye = () => {

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const eyeRef = useRef(null);

    const handleMouseMove = (e) => {
        if (eyeRef.current) {
          const { left, top, width, height } = eyeRef.current.getBoundingClientRect();
          const eyeRadius = 46; // half the width/height of the white circle
    
          const x = e.clientX - left;
          const y = e.clientY - top;
    
          // Constrain the mouse position to the bounds of the eye div
          const constrainedX = Math.min(Math.max(x, eyeRadius), width - eyeRadius);
          const constrainedY = Math.min(Math.max(y, eyeRadius), height - eyeRadius);
    
          setMousePosition({ x: constrainedX, y: constrainedY });
        }
      };
  
  return (
    <div className="absolute flex gap-3 top-14 right-5 rotate-[-12deg]">
      <div
        className=" flex justify-center items-center h-12 w-12 rounded-full bg-white "
        ref={eyeRef}
      >
        <motion.div
          animate={{
            x: mousePosition.x - 24, // 24 is half the width/height of the white circle to center it
            y: mousePosition.y - 24,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="h-4 w-4 rounded-full bg-stone-700"
        ></motion.div>
      </div>
      <div className=" flex justify-center items-center h-12 w-12 rounded-full bg-white ">
        <motion.div
          animate={{
            x: mousePosition.x - 24, // 24 is half the width/height of the white circle to center it
            y: mousePosition.y - 24,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="h-4 w-4 rounded-full bg-stone-700"
        ></motion.div>
      </div>
    </div>
  );
};

export default Eye;
