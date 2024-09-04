"use client";

import React, { useState, useRef, useEffect } from "react";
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
import animatedArrow from "../../assets/icons/animated_arrow.webp";
import angle from "../../assets/icons/angle.svg";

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
  illustration2,
  illustration3,
  illustration2,
  illustration1,
  illustration3,
  illustration4,
  illustration5,
  illustration5,
  illustration1,
  illustration4,
  null,
  null,
  null,
  null,
  null,
];

const team: TeamMember[][] = [
  [
    {
      name: "cryptorohittt",
      image: rohit,
      telegram: "https://t.me/cryptorohittt",
    },
    { name: "xhakti", image: shakti, telegram: "https://t.me/web3xhakti" },
    {
      name: "viky4web3",
      image: vicky,
      telegram: "https://t.me/viky4web3",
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
  ],
  [
    {
      name: "devon",
      image: abhishek,
      telegram: "https://t.me/abhishek_007",
    },
    {
      name: "kunalshah017",
      image: kunal,
      telegram: "https://t.me/kunalshah017",
    },
  ],
];

const TeamMember = ({ name, image, telegram }: TeamMember) => {
  const [isClient, setIsClient] = useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent the default link redirection

    setTimeout(() => {
      window.open(telegram, "_blank"); // Open the link in a new tab after 200ms
    }, 250);
  };

  const illustrationTop =
    illustrations[Math.floor(Math.random() * illustrations.length)];

  const illustrationBottom = illustrations.filter(
    (illustration) => illustration !== illustrationTop
  )[Math.floor(Math.random() * (illustrations.length - 1))];

  const animation = generateRandomWiggleAnimation();

  if (!isClient) return null;

  return (
    <div
      className="flex flex-col items-center justify-center relative h-fit"
      onClick={handleClick}
    >
      <MotionDiv
        className="absolute md:top-1 md:-left-2 top-0 left-0"
        animate={animation}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {illustrationTop !== null && (
          <Image
            src={illustrationTop}
            alt="illustration"
            className="md:h-10 md:w-10 h-5 w-5 select-none"
            onError={(e) => (e.currentTarget.style.display = "none")}
            draggable={false}
          />
        )}
      </MotionDiv>
      <MotionDiv
        className="bg-[#9d6cff] rounded-full overflow-hidden z-10 w-20 md:w-24 lg:w-36 aspect-square"
        initial={{ scale: 1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <Image
          src={image}
          alt={name}
          className="object-cover w-full h-full select-none"
          draggable={false}
        />
      </MotionDiv>
      <div className="text-white mt-4 md:text-lg text-sm font-montserrat font-semibold">
        {name}
      </div>
      <MotionDiv
        className="absolute md:bottom-7 md:right-2 bottom-9 -right-1"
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
            className="md:h-10 md:w-10 h-5 w-5 select-none"
            onError={(e) => (e.currentTarget.style.display = "none")}
            draggable={false}
          />
        )}
      </MotionDiv>
    </div>
  );
};

const AnimatedButton = ({
  btnText,
  link,
  newTab,
}: {
  btnText: string;
  link: string;
  newTab: boolean;
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
  };

  return (
    <Link href={link} target={newTab ? "_blank" : "_self"}>
      <MotionDiv
        whileTap={{ scale: 0.95, x: 2, y: 2 }}
        className="relative cursor-pointer"
        onTapStart={handleClick}
        onTapCancel={() => setIsClicked(false)}
      >
        <MotionDiv
          className="absolute top-0 left-0 w-full h-full bg-[#eb42f9] rounded-full"
          animate={{ x: isClicked ? 1 : 4, y: isClicked ? 1 : 4 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
        <div className="relative bg-white py-2 px-2 pl-4 md:text-xl text-sm font-montserrat font-medium rounded-full flex justify-center items-center">
          {btnText}
          <span>
            <Image src={angle} alt="angle" className="md:h-7 md:w-7 h-5 w-5 " />
          </span>
        </div>
      </MotionDiv>
    </Link>
  );
};

const Page = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const totalSlides = team.length;
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const checkArrowsVisibility = () => {
      if (!scrollContainerRef.current) return;

      const container = scrollContainerRef.current;
      const { scrollLeft, scrollWidth, clientWidth } = container;

      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollWidth > clientWidth + scrollLeft);
    };

    const timeoutId = setTimeout(checkArrowsVisibility, 100);

    window.addEventListener("resize", checkArrowsVisibility);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.addEventListener(
        "scroll",
        checkArrowsVisibility
      );
    }

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkArrowsVisibility);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.removeEventListener(
          "scroll",
          checkArrowsVisibility
        );
      }
    };
  }, []);

  const handleRightSwipe = () => {
    if (scrollContainerRef.current && currentSlide < totalSlides - 1) {
      setCurrentSlide((prevSlide) => prevSlide + 1);
      const containerWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: containerWidth + 1,
        behavior: "smooth",
      });
    }
  };

  const handleLeftSwipe = () => {
    if (scrollContainerRef.current && currentSlide > 0) {
      setCurrentSlide((prevSlide) => prevSlide - 1);
      console.log("left swipe");
      const containerWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: -containerWidth - 1,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen h-full w-full bg-gradient p-4 md:p-6 flex flex-col justify-center items-center">
      <div className="text-white md:text-[3.25rem] text-2xl font-medium font-montserrat ">
        wow... you caught us IRL!
      </div>
      <div className="text-white text-center md:text-2xl text-[0.7rem] font-medium font-montserrat md:mt-[1.5rem] ">
        tap the person you want to connect with on telegram
      </div>
      <div className="relative md:w-[90%] w-full md:mt-20 mt-12 flex justify-center">
        {showLeftArrow && (
          <div
            className="absolute md:top-1/2 top-[60%] md:-left-6 left-0 -translate-y-1/2 cursor-pointer z-10"
            onClick={handleLeftSwipe}
          >
            <Image
              src={animatedArrow}
              alt="arrow"
              className="md:w-28 md:h-28 h-12 w-12 rotate-180 select-none"
              draggable={false}
            />
          </div>
        )}

        <div
          ref={scrollContainerRef}
          className="md:w-[90%] w-full relative flex overflow-auto hide-scrollbar"
        >
          {team.map((members) => (
            <div className="w-full flex-shrink-0 grid md:grid-cols-5 grid-cols-3 auto-cols-max justify-items-center items-center ">
              <div className="col-span-full flex flex-wrap justify-evenly w-full gap-4 ">
                {members.map((member) => (
                  <TeamMember key={member.name} {...member} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {showRightArrow && (
          <div
            className="absolute md:top-1/2 top-[60%] md:-right-6 right-0 -translate-y-1/2 cursor-pointer z-10"
            onClick={handleRightSwipe}
          >
            <Image
              src={animatedArrow}
              alt="arrow"
              className="md:w-28 md:h-28 h-12 w-12 select-none"
              draggable={false}
            />
          </div>
        )}

        <div className="absolute -bottom-7 md:-bottom-10 left-0 right-0 flex justify-center items-center">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 mx-1 rounded-full cursor-pointer transition-all duration-300 ${
                currentSlide === index ? "bg-[#9d6cff]" : "bg-gray-400 scale-75"
              }`}
              onClick={() => {
                if (scrollContainerRef.current) {
                  setCurrentSlide(index);
                  scrollContainerRef.current.scrollTo({
                    left: scrollContainerRef.current.clientWidth * index,
                    behavior: "smooth",
                  });
                }
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center md:gap-10 gap-5 md:mt-24 mt-12">
        <AnimatedButton btnText="website?" link={"/"} newTab={false} />
        <Image src={logo} alt="logo" className="md:h-10 h-7 w-auto" />
        <AnimatedButton
          btnText="webapp?"
          link={"https://app.getwalletx.com/"}
          newTab={true}
        />
      </div>
      <div className="flex justify-center items-center gap-7 mt-7">
        <Link href="https://discord.gg/Mc2XAUMvGb" target="_blank">
          <Image
            src={discord}
            className="md:h-10 md:w-10 h-7 w-7"
            alt="discord"
          />
        </Link>
        <Link href="https://twitter.com/getwalletx" target="_blank">
          <Image
            src={twitter}
            className="md:h-9 md:w-9 h-5 w-5"
            alt="twitter"
          />
        </Link>
        <Link href="https://t.me/getwalletx" target="_blank">
          <Image
            src={telegram}
            className="md:h-10 md:w-10 h-7 w-7"
            alt="telegram"
          />
        </Link>
        <Link
          href="https://www.linkedin.com/company/getwalletx"
          target="_blank"
        >
          <Image
            src={linkedin}
            className="md:h-12 md:w-12 h-7 w-7"
            alt="linkedin"
          />
        </Link>
        <Link href="https://getwalletx.medium.com/" target="_blank">
          <Image
            src={medium}
            className="md:h-10 md:w-10 h-7 w-7"
            alt="medium"
          />
        </Link>
        <Link href="https://www.youtube.com/@getWalletX" target="_blank">
          <Image
            src={youtube}
            className="md:h-10 md:w-10 h-7 w-7"
            alt="youtube"
          />
        </Link>
      </div>
    </div>
  );
};

export default Page;
