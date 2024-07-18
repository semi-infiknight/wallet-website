"use client";
import React, { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { GasDataType, GasDataTypeDefault } from "../../utils/Types";
import { externalAxiosGet } from "../../services/axios";
import GasBox from "../../components/GasBox";
import Loader from "../../components/Loader";

import gastank from "../../assets/gastank.png";
import logofull from "../../assets/logo.png";
import twitter from "../../assets/socials/twitter.svg";
import discord from "../../assets/socials/discord.svg";
import telegram from "../../assets/socials/telegram.svg";

const page = () => {
  const [address, setAddress] = useState("");
  const [disableBtn, setDisableBtn] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [showApiError, setApiError] = useState(false);
  const [hideUi, setHideUi] = useState(false);
  const [noTransactionsFound, setNoTransactionsFound] = useState(false);
  const [gasData, setGasData] = useState<{ [key: string]: GasDataType }>({
    key: GasDataTypeDefault,
  });

  const putAddress = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setAddress(e.target.value);
  };

  useEffect(() => {
    if (address && ethers.utils.isAddress(address)) {
      setDisableBtn(false);
    } else {
      setDisableBtn(true);
    }
  }, [address]);

  const getGas = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("getGas");
    setShowLoader(true);
    setNoTransactionsFound(false);
    try {
      const result = await externalAxiosGet(`/api/GasChecker/${address}`);

      if (result?.data) {
        setGasData(result.data);
        setHideUi(true);
      }
      setShowLoader(false);
      setApiError(false);
      console.log(result.data);
    } catch (error) {
      console.log(error);
      setShowLoader(false);
      setApiError(true);
    }
  };

  const totalGasFees = Object.keys(gasData)
    .reduce((prevTotal, data) => {
      const gasFee = gasData[data].gas_fee_usd_value;
      return gasFee !== null ? prevTotal + Number(gasFee) : prevTotal;
    }, 0)
    .toFixed(2);

  useEffect(() => {
    if (address && ethers.utils.isAddress(address)) {
      setDisableBtn(false);
    } else {
      setDisableBtn(true);
    }
  }, [address]);

  const checkNoTransactions = () => {
    if (JSON.stringify(Object.keys(gasData)) === JSON.stringify(["key"])) {
      return;
    }
    console.log("checking no transactions");
    let noTransactionsCount = 0;
    Object.keys(gasData).map((data) => {
      if (gasData[data].transactions_count === null) {
        noTransactionsCount++;
        console.log(noTransactionsCount);
      }
    });

    if (noTransactionsCount === Object.keys(gasData).length) {
      console.log("no transactions found");
      setNoTransactionsFound(true);
    }
  };

  useEffect(() => {
    checkNoTransactions();
  }, [gasData]);

  return (
    <div className="bg-black md:overflow-hidden w-full text-white md:h-screen min-h-screen flex flex-col">
      <div className="relative text-center text-xl md:text-2xl lg:text-3xl py-6 md:py-8 font-semibold">
        <Link href={"/"}>
          <Image
            src={logofull}
            alt="WalletX"
            className="absolute left-[4%] md:left-[10%] h-6 md:h-8 w-fit object-scale-down"
          />
        </Link>
        <p className="cursor-pointer" onClick={() => window.location.reload()}>
          Gas Checker
        </p>
      </div>

      <div className=" w-full flex flex-grow overflow-y-auto">
        <div
          className={`${
            hideUi ? "  md:hidden" : " justify-around"
          } flex h-full md:w-1/2 w-full flex-col md:justify-between  p-4 md:p-8 md:pt-12`}
        >
          <p
            className={
              hideUi
                ? " hidden"
                : "w-full text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold tracking-wider text-center md:text-left !leading-[1.5] md:!leading-[2]"
            }
          >
            Find out how much $$ you have spent as
            <span className="bg-gradient-to-r from-[#a961f0] to-[#6644e1] bg-clip-text text-transparent font-bold">
              {" "}
              Gas fees{" "}
            </span>
            on individual networks
          </p>

          <div
            className={`${
              hideUi ? "mt-0" : "mt-6"
            } w-full md:mt-0 md:p-4 md:hidden flex flex-col`}
          >
            {address.length > 0 && !ethers.utils.isAddress(address) && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Invalid address. Please enter a valid address.
              </motion.p>
            )}
            {showApiError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Couldn't fetch Gasfees. Please try again later.
              </motion.p>
            )}
            <form
              className="flex flex-col items-center gap-4"
              onSubmit={getGas}
            >
              <input
                type="string"
                accept="string"
                placeholder="Please enter your wallet address "
                onChange={putAddress}
                value={address}
                required
                className="p-2 px-4 w-full rounded-xl text-white bg-zinc-900 border-y border-y-[#a66cff] focus:outline-none focus:border-y-2"
              />
              <div className="relative ">
                <button
                  type="submit"
                  disabled={disableBtn}
                  className={`bg-zinc-900   p-2 px-4 w-fit rounded-lg ${
                    disableBtn ? "!text-slate-500" : "text-white"
                  }`}
                >
                  Calculate gas spent
                </button>

                <div className="absolute right-[-56px] -top-1 ">
                  {showLoader && <Loader />}
                </div>
              </div>
            </form>

            <div className={hideUi ? "hidden" : "flex-grow  "}>
              <Image
                src={gastank}
                alt="gastank"
                className="w-full h-[14em] p-6 object-scale-down"
              />
            </div>
          </div>

          <div className={!hideUi ? "hidden" : "w-full mt-8"}>
            <p className="text-xl md:text-2xl lg:text-3xl font-semibold w-fit mx-auto">
              Total gas fees spent: ${totalGasFees}
            </p>
            <p className="flex flex-col items-center gap-2 mt-4">
              Want to save the gas fee for future transactions?
                <a href="https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh" target="_blank" className="w-fit px-3 py-1 rounded-md bg-gradient-to-r from-[#a961f0] to-[#6644e1]">
                  Download Walletx
                </a>{" "} 

              </p>
          </div>

          <div className=" mx-auto text-white mt-8 lg:mt-8 xl:mt-12 overflow-y-auto hide-scrollbar md:hidden">
            {hideUi &&
              (!noTransactionsFound ? (
                <div>
                  <div className="flex justify-center gap-4 flex-wrap ">
                    {Object.keys(gasData).map((data: string, idx: number) => {
                      if (gasData[data].transactions_count !== null) {
                        return (
                          <GasBox
                            key={idx}
                            keyProp={data}
                            gasDetails={gasData[`${data}`]}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              ) : (
                <>
                  <div className="h-full flex justify-center items-center pt-[70%]">
                    <p className="text-2xl font-semibold">
                      No Transaction found!
                    </p>
                  </div>
                </>
              ))}
          </div>

          <div className={hideUi ? "hidden" : ""}>
            <p className="text-lg md:text-xl font-bold">
              Choose WalletX for Gasless Transactions
            </p>
            <button
              className="px-4 py-2 rounded-md mt-4 bg-gradient-to-r from-[#a961f0] to-[#6644e1]"
              onClick={() =>
                window.open(
                  "https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh"
                )
              }
            >
              Download Now!
            </button>
          </div>
        </div>

        <div
          className={`${
            hideUi ? "w-full pb-0" : "w-1/2"
          } p-8 pt-10 hidden md:flex flex-col`}
        >
          <div className="flex w-full">
            <div className={!hideUi ? "hidden " : " flex flex-col w-1/2"}>
              <p className="text-xl md:text-2xl lg:text-3xl font-semibold w-fit">
                Total gas fees spent: ${totalGasFees}
              </p>
              <p className="flex flex-col justify-center gap-2 mt-4">
              Want to save the gas fee for future transactions?
                <a href="https://chromewebstore.google.com/detail/walletx-a-gasless-smart-w/mdjjoodeandllhefapdpnffjolechflh" target="_blank" className="w-fit px-3 py-1 rounded-md bg-gradient-to-r from-[#a961f0] to-[#6644e1]">
                  Download Walletx
                </a>{" "} 

              </p>
            </div>

            <form
              className={`${
                hideUi ? "w-1/2  " : "w-full mt-2"
              } flex flex-col items-center gap-4 relative`}
              onSubmit={getGas}
            >
              <input
                type="string"
                accept="string"
                placeholder="Please enter your wallet address "
                onChange={putAddress}
                value={address}
                required
                className="p-2 px-4 w-full rounded-xl text-white bg-zinc-900 border-y border-y-[#a66cff] focus:outline-none focus:border-y-2"
              />
              <div className="relative ">
                <button
                  type="submit"
                  disabled={disableBtn}
                  className={`bg-zinc-900   p-2 px-4 w-fit rounded-lg ${
                    disableBtn ? "!text-slate-500" : "text-white"
                  }`}
                >
                  Calculate gas spent
                </button>

                <div className="absolute right-[-56px] -top-1 ">
                  {showLoader && <Loader />}
                </div>
              </div>
              <div className="absolute top-[-2em] w-full">
                {address.length > 0 && !ethers.utils.isAddress(address) && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4"
                  >
                    Invalid address. Please enter a valid address.
                  </motion.p>
                )}
                {showApiError && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4"
                  >
                    Couldn't fetch Gasfees. Please try again later.
                  </motion.p>
                )}
              </div>
            </form>
          </div>

          <div
            className={`${
              hideUi ? "hidden" : "flex-grow overflow-hidden relative"
            }`}
          >
            <Image
              src={gastank}
              alt="gastank"
              className="absolute inset-0 w-full h-full p-6 pb-0 object-scale-down"
            />
          </div>

          <div
            className={`${
              hideUi && "mt-8  xl:mt-12"
            } mx-auto w-[80%] text-white overflow-y-auto hide-scrollbar`}
          >
            {hideUi &&
              (!noTransactionsFound ? (
                <div>
                  <div className="flex justify-center gap-4 flex-wrap ">
                    {Object.keys(gasData).map((data: string, idx: number) => {
                      if (gasData[data].transactions_count !== null) {
                        return (
                          <GasBox
                            key={idx}
                            keyProp={data}
                            gasDetails={gasData[`${data}`]}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              ) : (
                <>
                  <div className="h-full flex justify-center pt-[10%]">
                    <p className="text-2xl font-semibold">
                      No Transaction found!
                    </p>
                  </div>
                </>
              ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center gap-2 p-4">
        Connect with us:
        <div className="flex items-center gap-2">
          <Link
            href="https://x.com/getwalletx"
            target="_blank"
            rel="noreferrer"
          >
            <Image src={twitter} alt="twitter" className="h-5 w-5" />
          </Link>
          <Link
            href="https://discord.gg/hHt2H3rwv8"
            target="_blank"
            rel="noreferrer"
          >
            <Image src={discord} alt="discord" className="h-6 w-6" />
          </Link>
          <Link href="https://t.me/getwalletx" target="_blank" rel="noreferrer">
            <Image src={telegram} alt="telegram" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
