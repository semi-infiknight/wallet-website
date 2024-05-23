import React from "react";
import close from "../assets/icons/close.svg";
import Image from "next/image";
import { motion } from "framer-motion";
import useSound from "use-sound";
import unselect from "../assets/sounds/unselected.wav";
import { useMute } from '../app/MuteContext';

const Sidebar = ({ name, about, closeBtn }) => {
  const [playUnselect] = useSound(unselect, { volume: 0.25 });
  const { isMuted } = useMute();

  function handleClick(event) {
    event.stopPropagation();
  }

  return (
    <motion.div
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      exit={{ opacity: 0 }}
      className="lg:h-screen absolute lg:top-0 right-0 lg:w-1/2 w-full bottom-0 h-[50vh] px-4 lg:px-0 lg:border-s-2  border-white  text-white"
    >
      <div className="bg-white flex justify-around h-full w-full lg:pt-[20%] pt-4 pb-10 pr-10  border-t-2 lg:border-none rounded-t-2xl lg:rounded-none border-white bg-opacity-40">
        <Image
          onClick={() => {
            closeBtn();
            !isMuted && playUnselect();
          }}
          src={close}
          className="lg:h-12 h-[1.875em]  w-fit lg:mx-10 mx-4 cursor-pointer"
          alt="close"
        />
        <div className="flex flex-col lg:gap-[5%] gap-4 w-full">
          <p className="lg:text-5xl text-xl md:text-3xl font-bold">{name}</p>
          <ul className="flex flex-col gap-4 md:gap-6 list-disc pl-6 max-h-inherit overflow-y-auto styled-scroll">
            {about.map((point, index) => (
              <li key={index} className="text-xl md:text-2xl">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
