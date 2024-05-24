import ComingSoon from "../../../components/ComingSoon";
import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WalletX | Wax",
  description:
    "WalletX is a non-custodial browser-based extension that allows you to do gasless transactions across all major EVMs. Download now from getWalletX.com or watch our demo video on Twitter.",
};

const page = () => {
  return (
    <div className="text-2xl h-screen w-screen flex justify-center items-center font-semibold bg-gradient text-white">
      <ComingSoon />
    </div>
  );
};

export default page;
