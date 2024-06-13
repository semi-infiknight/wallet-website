"use client";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { externalAxiosGet } from "../services/axios";
import { GAS_CHECKER_API } from "../utils/constant";
import { GasDataType, GasDataTypeDefault } from "../utils/Types";
import { motion } from "framer-motion";
import GasBox from "./GasBox";
import Loader from "./Loader";

const GasChecker = () => {
  const [address, setAddress] = useState("");
  const [showMsg, setShowMsg] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [disableBtn, setDisableBtn] = useState(false);
  const [showApiError, setApiError] = useState(false);
  const [gasData, setGasData] = useState<{ [key: string]: GasDataType }>({
    key: GasDataTypeDefault,
  });

  const putAddress = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setAddress(e.target.value);
  };

  const getGas = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowLoader(true);
    try {
      const result = await externalAxiosGet(`/api/GasChecker/${address}`);

      if (result?.data) {
        setGasData(result.data);
      }
      setShowLoader(false);
      setApiError(false);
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

  return (
    <div className="h-fit hide-scrollbar mt-[3%]">
      <form
        className="w-4/5 md:w-[70%] lg:w-[60%] mx-auto flex flex-col gap-4 md:gap-6 items-center relative"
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
        <button
          type="submit"
          disabled={disableBtn}
          className={`bg-zinc-900   p-2 px-4 w-fit rounded-lg ${
            disableBtn ? "text-slate-500 mb-6" : "text-white"
          }`}
        >
          Calculate loss
        </button>
        {address.length > 0 && !ethers.utils.isAddress(address) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-2 md:mt-4 font-normal absolute bottom-[-2em]"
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
            className="mt-2 md:mt-4 font-normal absolute bottom-[-2em]"
          >
            Couldn't fetch Gasfees. Please try again later.
          </motion.p>
        )}

        {showLoader && <Loader />}
      </form>

      <div className="w-4/5 mx-auto text-white mt-6 md:mt-8 h-[60vh] overflow-y-auto hide-scrollbar">
        {Object.keys(gasData).length &&
        !Object.keys(gasData).includes("key") ? (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
            <motion.div className="flex pt-6 md:pt-8 lg:pt-10 pb-4">
              <motion.div
                className={`${
                  showMsg ? "items-center" : "flex-col"
                } flex gap-3 md:gap-4 w-fit`}
              >
                <p className="text-xl md:text-2xl lg:text-3xl font-semibold w-fit">
                  Total gas fees spent: ${totalGasFees}
                </p>
                {!showMsg && (
                  <motion.button
                    onClick={() => {
                      setShowMsg(true);
                    }}
                    className="px-4 py-2 mt-4 w-fit rounded-2xl text-black fancy-button"
                  >
                    Click to know how much gas WalletX would have costed you!
                  </motion.button>
                )}
              </motion.div>
              {showMsg && (
                <motion.div
                  className="flex-grow flex flex-col justify-between"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-[4rem] text-center font-bold">$0</p>
                  <p className="text-center font-semibold">
                    WE DONT LET OUR USERS PAY
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        ) : (
          <p className="w-full h-full pt-[10%] rounded-xl px-8 font-2xl md:text-3xl font-semibold tracking-wider leading-loose">
            Track your{" "}
            <span className="bg-gradient-to-r from-[#a961f0] to-[#6644e1] bg-clip-text text-transparent font-bold">
              Gas fees
            </span>{" "}
            and optimize your blockchain transactions with transparent,
            real-time insights.
          </p>
        )}
      </div>
    </div>
  );
};

export default GasChecker;
