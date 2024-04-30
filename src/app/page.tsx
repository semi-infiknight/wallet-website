"use client";
import Image from "next/image";
import ellipsis from "./assets/bg-ellipse.svg";
import dappConnection from "./assets/cropped/dapp-connection.png";
import gasless from "./assets/cropped/gasless.png";
import multichain from "./assets/cropped/multichain.png";
import smartWallet from "./assets/cropped/smart-wallets.png";
import stateOfArt from "./assets/cropped/state-of-art.png";
import line from "./assets/icon.svg";
import logo from "./assets/walletx.png";

import discord from "./assets/icons/discord.svg";
import telegram from "./assets/icons/telegram.svg";
import twitter from "./assets/icons/twitter.svg";

import "./globals.css";
import { useState } from "react";
export default function Home() {
  const [hoveredState, setHoveredState] = useState("");
  const [selectedFeature, setSelectedFeature] = useState("");

  return (
    <div className="h-screen w-screen bg-gradient ">
      <div className="h-full w-full flex flex-col justify-around items-center">
        <div className="absolute h-screen w-screen flex justify-center items-center blur-[60px]  ">
          <Image src={ellipsis} className="h-[50vh] w-fit" alt="state-of-art" />
        </div>

        <div>
          <Image src={logo} className="h-12 w-fit" alt="WalletX" />
          <button
            className="px-6 py-1 text-white rounded btn-gradient block mx-auto text-sm mt-4
        "
          >
            Download Now
          </button>
        </div>

        <div className="flex w-fit mb-[-2em] relative justify-center">
          <div className="grow object-contain">
            <div
              onMouseEnter={() => setHoveredState("multichain")}
              onMouseLeave={() => setHoveredState("")}
              className=" shake-vertical"
            >
              <p
                className={
                  hoveredState == "multichain"
                    ? " font-semibold w-fit text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden"
                }
              >
                Multichain
              </p>

              <Image
                src={multichain}
                className="h-[16rem] w-fit "
                alt="multi-chain"
              />
            </div>
          </div>

          <div className="grow w-fit ml-[-4em] mt-[5em]">
            <div
              onMouseEnter={() => setHoveredState("stateOfArt")}
              onMouseLeave={() => setHoveredState("")}
              className=" shake-vertical"
            >
              <p
                className={
                  hoveredState == "stateOfArt"
                    ? "font-semibold w-fit text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden"
                }
              >
                State Of Art
              </p>
              <Image
                src={stateOfArt}
                className="h-[12rem] w-fit shake-vertical-reverse"
                alt="state-of-art"
              />
            </div>
          </div>

          <div className="grow w-fit ml-[-4em] mt-[-3em]">
            <div
              onMouseEnter={() => setHoveredState("smartwallet")}
              onMouseLeave={() => setHoveredState("")}
              className=" shake-vertical"
            >
              <p
                className={
                  hoveredState == "smartwallet"
                    ? "font-semibold w-fit text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden"
                }
              >
                Smart Wallet
              </p>
              <Image
                src={smartWallet}
                className="h-[16rem] w-fit shake-vertical"
                alt="smart-walllet"
              />
            </div>
          </div>

          <div className="grow w-fit ml-[-6em] mt-[-2em]">
            <div
              onMouseEnter={() => setHoveredState("dappConnection")}
              onMouseLeave={() => setHoveredState("")}
              className=" shake-vertical"
            >
              <p
                className={
                  hoveredState == "dappConnection"
                    ? "font-semibold w-fit whitespace-nowrap text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden"
                }
              >
                Dapp Connection
              </p>
              <Image
                src={dappConnection}
                className="h-[19rem] w-fit shake-vertical-reverse"
                alt="dapp-connection"
              />
            </div>
          </div>

          <div className="grow w-fit ml-[-6em] mt-[-1em]">
            <div
              onMouseEnter={() => setHoveredState("gasless")}
              onMouseLeave={() => setHoveredState("")}
              className=" shake-vertical"
            >
              <p
                className={
                  hoveredState == "gasless"
                    ? "font-semibold w-fit text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden"
                }
              >
                Gasless
              </p>
              <Image
                src={gasless}
                className="h-[16rem] w-fit shake-vertical"
                alt="gasless"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <Image src={line} className="  w-[40vw]" alt="state-of-art" />
          <div className="flex gap-12 mt-4">
            <Image src={twitter} className="h-8 w-fit" alt="twitter" />
            <Image src={telegram} className="h-8 w-fit" alt="telegram" />
            <Image src={discord} className="h-8 w-fit" alt="discord" />
          </div>
        </div>
      </div>

      <div className="w-1/2 p-16 h-full absolute top-0 right-0 text-white bg-white bg-opacity-35">
          <p className="text-5xl font-bold">Multichain Universe</p>
          <p className="text-2xl mt-6">
            Transcend blockchain boundaries and effortlessly manage your assets
            across multiple chains. Unlock the full potential of Decentralized
            Finance (Defi) by swapping and bridging your assets across chains
            effortlessly.
          </p>
      </div>
    </div>
  );
}
