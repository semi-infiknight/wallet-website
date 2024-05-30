import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/icons/walletx.png"
import Image from "next/image";
import topRight from  "../assets/icons/top-right.svg"

 const slideInTopVariants = {
    hidden: { y: -500, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };
  
   const slideOutTopVariants = {
    hidden: { y: 0, opacity: 1 },
    visible: { y: -500, opacity: 0 },
  };
  

const TopDiv = ({variants}) => {
  return (
    <motion.div
      className=""
      variants={variants ? slideInTopVariants : slideOutTopVariants}
      initial="0"
      animate="hidden"
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Image src={logo} className="h-12 w-fit mx-auto mb-4" alt="WalletX" />
      <a
        href="https://t.me/getwalletx"
        target="_blank"
        className="px-6 py-2 text-white flex justify-center items-center gap-2 font-thin w-fit rounded-2xl bg-white bg-opacity-10 mx-auto  hover:scale-105 duration-300"
      >
        Join Telegram to Download WalletX
        <Image src={topRight} className="h-5 w-fit mx-auto" alt="WalletX" />
      </a>
    </motion.div>
  );
};  

export default TopDiv;
