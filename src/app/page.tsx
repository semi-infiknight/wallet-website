"use client";
import Image from "next/image";
import ellipsis from "./assets/bg-ellipse-cropped.svg";
import dappConnection from "./assets/cropped/dapp-connection.png";
import gasless from "./assets/cropped/gasless.png";
import multichain from "./assets/cropped/multichain.png";
import smartWallet from "./assets/cropped/smart-wallets.png";
import stateOfArt from "./assets/cropped/state-of-art.png";
import "./globals.css";
import { useState } from "react";
import Modal from "./components/Modal";
import { MULTI_CHAIN, STATE_OF_ART, chainWiseData } from "./utils/helper";

export default function Home() {
  const [hoveredState, setHoveredState] = useState("");
  const [selectedFeature, setSelectedFeature] = useState("");
  const [isModalOpen,setIsModalOpen] = useState<string|boolean>(false)

  const handleSelectFeature=(feature:string)=>{
    setSelectedFeature(feature)
    setIsModalOpen(feature)
  }

  return (
    <div className="h-screen w-screen bg-gradient flex justify-center items-center">
      <div className="flex w-fit  relative justify-center">
        <div className="grow object-contain">
          <div
            onMouseEnter={() => setHoveredState("multichain")}
            onMouseLeave={() => setHoveredState("")}
            className=" shake-vertical"
            onClick={() => handleSelectFeature(MULTI_CHAIN)}
          >
            <p
              className={
                hoveredState == "multichain"
                  ? " font-bold w-fit bg-white rounded px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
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
            onClick={() => handleSelectFeature(STATE_OF_ART)}
          >
            <p
              className={
                hoveredState == "stateOfArt"
                  ? " font-bold w-fit bg-white rounded px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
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
                  ? " font-bold w-fit bg-white rounded px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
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
                  ? " font-bold w-fit bg-white rounded px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em] whitespace-nowrap"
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
                  ? " font-bold w-fit bg-white rounded px-2 py-1 absolute right-[50%] translate-x-[50%] top-[-4em]"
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
      {!!isModalOpen && (
        <Modal
          isOpen={!!isModalOpen}
          onClose={() => setIsModalOpen(false)}
          children={
            <div className=" flex justify-center align-center">
              <div>
                <Image
                  src={chainWiseData[`${selectedFeature}`]?.logo}
                  className="h-[16rem] w-fit "
                  alt="multi-chain"
                />
              </div>
              <div className="fixed z-70 right-12 overflow-hidden flex flex-col max-w-[300px]">
                <h1 className="text-4xl">
                  {" "}
                  {chainWiseData[`${selectedFeature}`]?.title}
                </h1>
                <p>{chainWiseData[`${selectedFeature}`]?.description}</p>
              </div>
            </div>
          }
        />
      )}
    </div>
  );
}
