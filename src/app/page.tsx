"use client";
import Image from "next/image";
import ellipsis from "./assets/bg-ellipse.svg";
import dappConnection from "./assets/illustrations/dapp-connection.png";
import gasless from "./assets/illustrations/gasless.png";
import multichain from "./assets/illustrations/multichain.png";
import smartWallet from "./assets/illustrations/smart-wallets.png";
import stateOfArt from "./assets/illustrations/state-of-art.png";
import line from "./assets/line.svg";
import logo from "./assets/walletx.png";
import discord from "./assets/socials/discord.svg";
import telegram from "./assets/socials/telegram.svg";
import twitter from "./assets/socials/twitter.svg";
import "./globals.css";
import { useState } from "react";

export default function Home() {
  const [hoveredState, setHoveredState] = useState("");

  return (
    <div className="h-screen w-screen bg-gradient ">
      <div className="h-full w-full flex flex-col justify-around items-center">
        <div className="absolute h-screen w-screen flex justify-center items-center blur-[60px]">
          <Image src={ellipsis} className="h-[50vh] w-fit" alt="state-of-art" />
        </div>

        <div>
          <Image src={logo} className="h-12 w-fit" alt="WalletX" />
          <a href="https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh" target="_blank" className="px-6 py-1 text-white w-fit rounded btn-gradient block mx-auto text-sm mt-4">
            Download Now
          </a>
        </div>

        <div className="flex w-fit mb-[-2em] relative justify-center">
          <div className="grow object-contain cursor-pointer">
            <div
              onMouseEnter={() => setHoveredState("multichain")}
              onMouseLeave={() => setHoveredState("")}
              className="shake-vertical"
            >
              <p
                className={
                  hoveredState === "multichain"
                    ? " font-semibold w-fit text-white border-gradient border-b-2 px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
                    : "hidden slide-in-bottom-reverse"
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

          <div className="grow w-fit ml-[-4em] mt-[5em] cursor-pointer">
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

          <div className="grow w-fit ml-[-4em] mt-[-3em] cursor-pointer">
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

          <div className="grow w-fit ml-[-6em] mt-[-2em] cursor-pointer">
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

          <div className="grow w-fit ml-[-6em] mt-[-1em] cursor-pointer">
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

        <div className="flex flex-col items-center z-10">
          <Image src={line} className="  w-[40vw]" alt="state-of-art" />
          <div className="flex gap-12 mt-4">
            <a href="https://twitter.com/getWalletX" target="_blank">
              <Image src={twitter} className="h-8 w-fit" alt="twitter" />
            </a>
            <a href="https://t.me/getWalletX" target="_blank">
              <Image src={telegram} className="h-8 w-fit" alt="telegram" />
            </a>
            <a
              href="https://discord.gg/ucHHTkty"
              target="_blank"
              onClick={() => console.log("clicked")}
            >
              <Image src={discord} className="h-8 w-fit" alt="discord" />
            </a>
          </div>
        </div>
      </div>

      {/* SIDEBAR  */}

      {/* <div className="w-1/2 p-16 h-full absolute top-0 right-0 text-white bg-white bg-opacity-35">
          <p className="text-5xl font-bold">Multichain Universe</p>
          <p className="text-2xl mt-6">
            Transcend blockchain boundaries and effortlessly manage your assets
            across multiple chains. Unlock the full potential of Decentralized
            Finance (Defi) by swapping and bridging your assets across chains
            effortlessly.
          </p>
      </div> */}
    </div>
  );
}
