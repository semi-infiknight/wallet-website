"use client";
import React, { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useSound from "use-sound";
import Image from "next/image";
import illustrations from "../constants/illustration";

import Sidebar from "../components/Sidebar";
import TopDiv from "../components/TopDiv";
import BottomDiv from "../components/BottomDiv";
import MovingEyes from "../components/MovingEyes";
import StillEyes from "../components/StillEyes";

import select from "../assets/sounds/selected.wav";
import unselect from "../assets/sounds/unselected.wav";

import soundOn from "../assets/icons/soundOn.svg"
import soundOff from "../assets/icons/soundOff.svg"

import { useMute } from './MuteContext';

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState("");
  const [hovered, setHovered] = useState("");
  const { isMuted, toggleMute } = useMute();

  const [playSelect] = useSound(select, { volume: 0.25 });
  const [playUnselect] = useSound(unselect, { volume: 0.25 });

  const eyeRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const getFeatureDetails = (name) => {
    const feature = illustrations.find(
      (illustration) => illustration.name === name
    );
    return feature;
  };

  const closeBtn = () => {
    setSelectedFeature("");
  };

  const handleMouseMove = (e) => {
    if (eyeRef.current) {
      const { left, top, width, height } =
        eyeRef.current.getBoundingClientRect();
      const eyeRadius = 28; // half the width/height of the white circle INCREASE TO DECREASE THE RECT

      const x = e.clientX - left;
      const y = e.clientY - top;

      // const x = e.clientX ;
      // const y = e.clientY ;

      // Constrain the mouse position to the bounds of the eye div
      const constrainedX = Math.min(Math.max(x, eyeRadius), width - eyeRadius);
      const constrainedY = Math.min(Math.max(y, eyeRadius), height - eyeRadius);

      setMousePosition({ x: constrainedX, y: constrainedY });
    }
  };

  return (
    <motion.div
      onClick={() => {
        if (selectedFeature) {
          setSelectedFeature("");
          playUnselect();
        }
      }}
      onMouseMove={handleMouseMove}
      className="min-h-screen w-screen overflow-y-hidden flex gap-4 flex-col p-4 justify-around relative items-center bg-gradient"
    >
        <Image
          src={isMuted ? soundOff : soundOn }
          alt="back"
          className="absolute top-[2em] left-[2em] lg:h-12 h-8 w-fit opacity-40 "
          onClick={() => {toggleMute(!isMuted)}}
        />
      
      <TopDiv variants={selectedFeature} />

      <motion.div className="flex h-min lg:flex-nowrap lg:p-0 p-4 md:p-0 flex-wrap items-center justify-center z-20">
        {illustrations.map((illustration, index) => (
          <motion.div
            onClick={() => {
              setMousePosition({
                x: 30.83831787109375,
                y: 37.989845275878906,
              });

              setSelectedFeature(illustration.name);
              if (selectedFeature === "") {
                !isMuted &&
                playSelect();
              }
            }}
            key={index}
            className={`flex flex-col items-center w-1/2 xl:w-fit mb-2  cursor-pointer
            ${selectedFeature === illustration.name && "absolute mt-[-2em]"}
            ${
              selectedFeature === illustration.name && illustration.imgTranslate
            }
            ${!selectedFeature && illustration.css}
            ${
              selectedFeature &&
              selectedFeature !== illustration.name &&
              "hidden"
            }
            `}
            animate={{
              scale:
                hovered === illustration.name &&
                selectedFeature !== illustration.name
                  ? 1.1
                  : 1,

              translateY:
                selectedFeature !== illustration.name
                  ? index % 2 === 0
                    ? [5, 0]
                    : [0, 5]
                  : 0,

              transition: {
                translateY: {
                  duration: hovered !== illustration.name ? 2 : undefined,
                  repeat: hovered !== illustration.name ? Infinity : undefined,
                  repeatType:
                    hovered !== illustration.name ? "reverse" : undefined,
                  ease: hovered !== illustration.name ? "easeInOut" : undefined,
                },
              },
            }}
            onHoverStart={() => setHovered(illustration.name)}
            onHoverEnd={() => setHovered("")}
          >
            <motion.div
              animate={{
                rotate: selectedFeature ? [0, 6, -6, 6, -6, 0] : 0,
              }}
              transition={{
                duration: selectedFeature ? 6 : 0,
                repeat: selectedFeature ? Infinity : 0,
                repeatType: selectedFeature ? "loop" : "none",
                ease: selectedFeature ? "easeInOut" : "linear",
              }}
              className="z-20"
            >
              <motion.div
                className="z-60 relative"
                animate={{
                  scale: selectedFeature === illustration.name ? 1.5 : 1,
                }}
                drag={!selectedFeature}
                dragConstraints={{ top: 0, bottom: 0, right: 0, left: 0 }}
                dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
                dragElastic={0.2}
                whileDrag={{ cursor: "grabbing" }}
              >
                <Image
                  src={illustration.image}
                  className={`max-h-[10rem] lg:!max-h-[15rem] md:!max-h-[11rem] lg:p-0  w-fit object-scale-down ${illustration.imgCss}`}
                  alt={illustration.name}
                  key={index}
                  style={{ userSelect: "none" }}
                  draggable="false"
                  whileTap={{ cursor: "grabbing" }}
                />

                {selectedFeature === illustration.name ? (
                  <MovingEyes
                    passingRef={eyeRef}
                    mousePosition={mousePosition}
                    eyeCss={illustration.eyeCss}
                  />
                ) : (
                  <StillEyes
                    eyeCss={illustration.eyeCss}
                    eyeBall={illustration.eyeBall}
                  />
                )}
              </motion.div>
            </motion.div>

            <AnimatePresence>
              {!selectedFeature && hovered == illustration.name && (
                <motion.div
                  className="absolute bottom-[-2em] text-center text-white font-thin pt-2 z-0"
                  initial={{ translateY: -100, opacity: 0 }}
                  animate={{ translateY: 0, opacity: 1 }}
                  exit={{ translateY: -100, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {illustration.name}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>

      {selectedFeature && (
        <Sidebar
          name={getFeatureDetails(selectedFeature)?.name}
          about={getFeatureDetails(selectedFeature)?.about}
          closeBtn={closeBtn}
        />
      )}

      <BottomDiv selectedFeature={selectedFeature} />
    </motion.div>
  );
}
