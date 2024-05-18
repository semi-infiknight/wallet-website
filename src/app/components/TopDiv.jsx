import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/walletx.png"
import Image from "next/image";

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
      <Image src={logo} className="h-12 w-fit" alt="WalletX" />
      <a
        href="https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh"
        target="_blank"
        className="px-6 py-1 text-white font-bold w-fit rounded btn-gradient block mx-auto text-sm mt-4"
      >
        Download Now
      </a>
    </motion.div>
  );
};

export default TopDiv;
