"use client";
import React, { useEffect, useState } from "react";
import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";
import { DM_Sans } from "next/font/google";
import Link from "next/link";
import { motion } from "framer-motion";

const dmSans = DM_Sans({
  weight: "300",
  style: "normal",
  subsets: ["latin"],
});

export const RiveDemo = () => {
  const [riveSrc, setRiveSrc] = useState("404-mobile.riv");

  useEffect(() => {
    const updateSource = () => {
      const src = window.innerWidth > 768 ? "/404.riv" : "/404-mobile.riv";

      setRiveSrc(src);
    };

    updateSource();
    window.addEventListener("resize", updateSource);

    return () => window.removeEventListener("resize", updateSource);
  }, []);

  const { RiveComponent } = useRive({
    src: riveSrc,

    stateMachines: "Timeline 1",

    layout: new Layout({
      fit: Fit.Cover,
      alignment: Alignment.BottomCenter,
    }),
    autoplay: true,
  });

  return <RiveComponent />;
};

const NotFound = () => {
  return (
    <div className="bg-black">
      <motion.div
        className="absolute z-10 aspect-square max-md:[hidden] md:w-full md:max-w-sm rounded-full bg-blue-500/50"
        style={{
          filter: `blur(${Math.random() * 40 + 160}px)`,
          left: "35%",
          transform: "translateX(-50%)",
        }}
        animate={{
          scale: [1, 1.3, 1.5, 1.2, 1],
          x: ["5%", "7%", "5%", "7%", "5%"],
          y: ["2%", "0%", "2%", "0%", "2%"],
          filter: [
            "blur(120px)",
            "blur(180px)",
            "blur(170px)",
            "blur(160px)",
            "blur(120px)",
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          type: "tween",
        }}
      />
      <div
        className="flex flex-col h-full w-full items-center pt-[50%] md:pt-[7%] gap-10 "
        style={{
          fontFamily: dmSans.style.fontFamily,
        }}
      
      >
        
        <h2 className="text-balance text-center font-bold text-2xl flex flex-col gap-5 z-50 text-white">
          <em className="bg-gradient-to-b from-yellow-100 to-yellow-500 bg-clip-text not-italic text-transparent text-5xl md:text-7xl">
            404
          </em>
          Not the page you&apos;re looking for
        </h2>
        <Link href="/" className="z-10">
          <motion.button
            className="text-white py-2 px-4 font-bold text-xl rounded-md"
            style={{
              background: "rgba(32, 49, 83, 1)",
              borderRadius: "8px",
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              transition: "border-color 0.3s ease",
            }}
            whileHover={{
              borderColor: "rgba(255, 255, 255, 0.8)",
            }}
          >
            Home
          </motion.button>
        </Link>
        <div className="absolute  ">

        </div>
      </div>
      <div className="absolute bottom-0 w-screen h-[90%] m-0 p-0 bg-black ">
        <RiveDemo />
      </div>
    </div>
  );
};

export default NotFound;
