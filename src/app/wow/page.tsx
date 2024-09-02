"use client";

import React, { useState } from "react";
import logo from "../../assets/logo.png";
import Image, { StaticImageData } from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";

import illustration1 from "../../assets/illustrations/dapp-connection.png";
import illustration2 from "../../assets/illustrations/gasless.png";
import illustration3 from "../../assets/illustrations/multichain.png";
import illustration4 from "../../assets/illustrations/smart-wallets.png";
import illustration5 from "../../assets/illustrations/state-of-art.png";

import abhishek from "../../assets/team/abhishek.png";
import rohit from "../../assets/team/rohit.png";
import sandeep from "../../assets/team/sandeep.png";
import suraj from "../../assets/team/suraj.png";
import shakti from "../../assets/team/shakti.png";
import vicky from "../../assets/team/vicky.png";
import kunal from "../../assets/team/kunal.png";

import discord from "../../assets/socials/discord.svg";
import twitter from "../../assets/socials/twitter.svg";
import telegram from "../../assets/socials/telegram.svg";
import linkedin from "../../assets/socials/linkedin.svg";
import medium from "../../assets/socials/medium.svg";
import youtube from "../../assets/socials/youtube.svg";
import arrow from "../../assets/icons/arrow.svg";
import { AnimatePresence } from "framer-motion";

type TeamMember = {
  name: string;
  image: StaticImageData;
  telegram: string;
};

const MotionDiv = dynamic(
  () => import("framer-motion").then((mod) => mod.motion.div),
  {
    ssr: false,
  }
);

const generateRandomWiggleAnimation = () => {
  const scaleValues = [
    1,
    parseFloat((Math.random() * 0.1 + 1.01).toFixed(2)),
    1,
  ];
  const rotateValues = [
    0,
    Math.floor(Math.random() * 10 + 1),
    Math.floor(Math.random() * -10 - 1),
    0,
  ];
  const duration = parseFloat((Math.random() * 3 + 2).toFixed(1));

  return {
    scale: scaleValues,
    rotate: rotateValues,
    transition: {
      duration: duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  };
};

const illustrations = [
  illustration1,
  illustration2,
  illustration3,
  illustration4,
  illustration5,
  null,
  null,
];

const team: TeamMember[] = [
  {
    name: "cryptorohittt",
    image: rohit,
    telegram: "https://t.me/cryptorohittt",
  },
  {
    name: "web3sandyyy",
    image: sandeep,
    telegram: "https://t.me/web3sandyyy",
  },
  {
    name: "suraj",
    image: suraj,
    telegram: "https://t.me/walleyx_suraj",
  },
  { name: "xhakti", image: shakti, telegram: "https://t.me/web3xhakti" },
  {
    name: "viky4web3",
    image: vicky,
    telegram: "https://t.me/viky4web3",
  },
  {
    name: "abhishek",
    image: abhishek,
    telegram: "https://t.me/abhishek_007",
  },
  {
    name: "kunalshah017",
    image: kunal,
    telegram: "https://t.me/kunalshah017",
  },
];

let slideLeft = true;

const TeamMember = ({ name, image, telegram }: TeamMember) => {
  const [isClient, setIsClient] = useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const illustrationTop =
    illustrations[Math.floor(Math.random() * illustrations.length)];

  const illustrationBottom =
    illustrations[Math.floor(Math.random() * illustrations.length)];

  const animation = generateRandomWiggleAnimation();

  if (!isClient) return null;

  return (
    <Link href={telegram} target="_blank">
      <MotionDiv
        initial={{ opacity: 0, x: slideLeft ? 100 : -100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: slideLeft ? 100 : -100 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center relative h-fit"
      >
        <MotionDiv
          className="absolute md:-top-1 md:left-0 top-0 -left-3"
          animate={animation}
        >
          {illustrationTop !== null && (
            <Image
              src={illustrationTop}
              alt="illustration"
              className="md:h-10 md:w-10 h-8 w-8"
            />
          )}
        </MotionDiv>
        <div className="md:w-44 md:h-44 h-24 w-24 bg-[#9d6cff] flex justify-center items-end rounded-full overflow-hidden z-10">
          <Image src={image} alt={name} className="md:w-36 md:h-36 h-20 w-20" />
        </div>
        <div className="text-white mt-4 md:text-lg text-sm font-montserrat font-semibold">
          {name}
        </div>
        <MotionDiv
          className="absolute md:bottom-7 md:right-2 bottom-9 -right-3"
          animate={animation}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {illustrationBottom !== null && (
            <Image
              src={illustrationBottom}
              alt="illustration"
              className="md:h-10 md:w-10 h-8 w-8"
            />
          )}
        </MotionDiv>
      </MotionDiv>
    </Link>
  );
};

const Page = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 5;

  // Calculate current members to show based on currentPage
  const currentMembers = team.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const canGoForward = (currentPage + 1) * itemsPerPage < team.length;
  const canGoBackward = currentPage > 0;

  const handleNextPage = () => {
    if (canGoForward) {
      slideLeft = true;
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (canGoBackward) {
      slideLeft = false;
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <div className="min-h-screen h-full w-full bg-gradient p-4 md:p-6 flex flex-col justify-center items-center">
      <div className="text-white md:text-5xl text-2xl font-medium font-montserrat ">
        wow... you caught us IRL!
      </div>
      <div className="text-white text-center md:text-2xl text-[0.85rem] font-medium font-montserrat mt-4 ">
        tap the person you want to connect with on telegram
      </div>
      <div className="md:w-[90%] min-h-[300px] w-full grid grid-cols-3 gap-4 md:mt-20 mt-16 relative md:p-10 md:px-24 auto-cols-max justify-items-center">
        {canGoForward && (
          <div
            className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer"
            onClick={handleNextPage}
          >
            <Image
              src={arrow}
              alt="arrow"
              className="md:w-24 md:h-24 w-12 h-12"
            />
          </div>
        )}
        <div className="col-span-full flex flex-wrap justify-center items-center md:gap-28 gap-7">
          <AnimatePresence mode="wait">
            {currentMembers.map((member) => (
              <TeamMember key={member.name} {...member} />
            ))}
          </AnimatePresence>
        </div>
        {canGoBackward && (
          <div
            className="absolute top-1/2 left-0 -translate-y-1/2 cursor-pointer"
            onClick={handlePreviousPage}
          >
            <Image
              src={arrow}
              alt="arrow"
              className="md:w-24 md:h-24 w-12 h-12 rotate-180"
            />
          </div>
        )}
      </div>

      <div className="flex md:flex-row flex-col justify-center items-center md:gap-10 gap-5 md:mt-20 mt-10">
        <Link href={"/"}>
          <div className="bg-white py-2 px-4 text-xl font-montserrat font-medium rounded-full cursor-pointer">
            website?
          </div>
        </Link>
        <Image src={logo} alt="logo" className="h-10 w-auto" />
        <Link href={"https://app.getwalletx.com/"} target="_blank">
          <div className="bg-white py-2 px-4 text-xl font-montserrat font-medium rounded-full">
            webapp?
          </div>
        </Link>
      </div>
      <div className="flex gap-7 mt-10">
        <Link href="https://discord.gg/Mc2XAUMvGb" target="_blank">
          <Image
            src={discord}
            className="md:h-10 md:w-10 h-8 w-8"
            alt="discord"
          />
        </Link>
        <Link href="https://twitter.com/getwalletx" target="_blank">
          <Image
            src={twitter}
            className="md:h-9 md:w-9 h-6 w-6"
            alt="twitter"
          />
        </Link>
        <Link href="https://t.me/getwalletx" target="_blank">
          <Image
            src={telegram}
            className="md:h-10 md:w-10 h-8 w-8"
            alt="telegram"
          />
        </Link>
        <Link
          href="https://www.linkedin.com/company/getwalletx"
          target="_blank"
        >
          <Image
            src={linkedin}
            className="md:h-10 md:w-10 h-8 w-8"
            alt="linkedin"
          />
        </Link>
        <Link href="https://getwalletx.medium.com/" target="_blank">
          <Image
            src={medium}
            className="md:h-10 md:w-10 h-8 w-8"
            alt="medium"
          />
        </Link>
        <Link href="https://www.youtube.com/@getWalletX" target="_blank">
          <Image
            src={youtube}
            className="md:h-10 md:w-10 h-8 w-8"
            alt="youtube"
          />
        </Link>
      </div>
    </div>
  );
};

export default Page;
