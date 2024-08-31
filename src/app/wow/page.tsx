import React from "react";
import logo from "../../assets/logo.png";
import Image from "next/image";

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

import discord from "../../assets/socials/discord.svg";
import twitter from "../../assets/socials/twitter.svg";
import telegram from "../../assets/socials/telegram.svg";
import Link from "next/link";

const page = () => {
  const illustrations = [
    illustration1,
    illustration2,
    illustration3,
    illustration4,
    illustration5,
  ];

  const team = [
    { image: abhishek, telegram: "https://t.me/devoncolmen" },
    { image: rohit, telegram: "https://t.me/cryptorohittt" },
    { image: sandeep, telegram: "https://t.me/web3sandyyy" },
    { image: suraj, telegram: "https://t.me/walleyx_suraj" },
    { image: shakti, telegram: "https://t.me/web3xhakti" },
    { image: vicky, telegram: "https://t.me/viky4web3" },
  ];

  return (
    <div className="min-h-screen h-full w-full bg-gradient p-4 md:p-6 flex flex-col justify-between">
      <Image
        src={logo}
        alt="wow"
        className="w-full h-full object-scale-down max-w-[8em] md:max-w-[12em]"
      />

      <div>
        <div className="text-white w-fit mx-auto text-center mt-8">
          <p className="font-semibold text-2xl">Wow! You caught us IRL?</p>
          <p>Connect with us on telegram!</p>
        </div>

        <div className="flex gap-2 w-fit mx-auto mt-6">
          {illustrations.map((image, index) => (
            <Image
              src={image}
              key={index}
              className="h-8 w-8 aspect-square"
              alt="image"
            />
          ))}
        </div>
      </div>

      <div className="mt-10 mx-[10%] grid grid-cols-3 gap-4">
        {team.map((member, index) => (
          <a
            className="bg-white bg-opacity-60 w-fit rounded-full"
            key={index}
            href={member.telegram}
            target="_blank"
          >
            <Image
              src={member.image}
              className="h-16 w-16 relative top-[3px] left-[4px] mx-auto aspect-square object-scale-down bg-[#9d6cff] border rounded-full"
              alt="image"
            />
          </a>
        ))}
      </div>

      <Link
        href="/"
        className="p-2 px-3 bg-white rounded-lg font-semibold text-center w-[60%] mx-auto"
      >
        HOME
      </Link>

      <div className="flex gap-2 w-[80%] mx-auto justify-between ">
        <a href="https://discord.gg/Mc2XAUMvGb" target="_blank">
          <Image src={discord} className="h-10 w-10" alt="discord" />
        </a>
        <a href="https://twitter.com/getwalletx" target="_blank">
          <Image src={twitter} className="h-9 w-9" alt="twitter" />
        </a>
        <a href="https://t.me/getwalletx" target="_blank">
          <Image src={telegram} className="h-10 w-10" alt="telegram" />
        </a>
      </div>
    </div>
  );
};

export default page;
