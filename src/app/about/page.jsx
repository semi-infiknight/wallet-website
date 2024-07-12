"use client"
import Image from "next/image";
import React from "react";
import Link from "next/link";
import useSound from "use-sound";
import twitter from "../../assets/socials/twitter.svg";
import discord from "../../assets/socials/discord.svg";
import telegram from "../../assets/socials/telegram.svg";
import back from "../../assets/icons/back.svg";
import bgImg from "../../assets/icons/wordcloud.png";
import PeekIllustration from  "../../components/PeekIllustration";
import mainPage from "../../assets/sounds/mainPage.wav"
import { useMute } from '../MuteContext';

const page = () => {
  const [playBack] = useSound(mainPage, { volume: 0.25 });
  const { isMuted } = useMute();

  return (
    <div className="min-h-screen relative w-full bg-gradient  text-white  py-[10%] md:py-[6%] hide-scrollbar">
      <PeekIllustration />
      <Link className="z-50 absolute top-4 left-4" href={"/"}>
        <Image
          src={back}
          alt="back"
          className=" lg:h-12 h-8 w-fit opacity-40"
          onClick={() => {
            !isMuted && playBack();
          }}
        />
      </Link>
      <Image
        src={bgImg}
        alt=""
        className="z-0 fixed top-0 left-0 h-screen w-full opacity-[0.10] object-cover blur-sm"
      />
      <div className="z-10 max-w-[90%] md:w-4/5 lg:w-[70%] xl:w-3/5 mx-auto text-justify flex flex-col gap-6 md:gap-20 text-base md:text-lg hide-scrollbar">
        <div className="">
          <div className="flex justify-between items-center  mb-3 md:mb-8">
            <p className="text-2xl md:text-5xl font-semibold"> About WalletX</p>

            <div className="flex relative z-50 gap-3 md:gap-6  w-fit p-2">
            <a href="https://discord.gg/Mc2XAUMvGb" target="_blank">
              <Image
                src={discord}
                className="h-7 w-7 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="discord"
              />
            </a>
            <a href="https://twitter.com/getwalletx" target="_blank">
              <Image
                src={twitter}
                className="h-6 w-6 md:h-9 md:w-9 hover:scale-110 duration-200"
                alt="twitter"
              />
            </a>
            <a href="https://t.me/getwalletx" target="_blank">
              <Image
                src={telegram}
                className="h-7 w-7 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="telegram"
              />
            </a>
          </div>
          </div>
          <p>
            WalletX is the future of smart wallet technology. It is designed to
            empower its users with state-of-the-art security, unparalleled
            flexibility, and innovative monetization opportunities built over a
            unique P2P advertisement layer. Discover the WalletX difference and
            how we’re redefining the interaction between users, decentralized
            applications (dApps), and the broader web3 ecosystem.
          </p>
        </div>
        <div>
          <p className="text-xl md:text-3xl font-semibold mb-3 md:mb-4">
            Problem Statement:
          </p>
          <p>
            In the current landscape of on-chain and Web3 wallet usage, users
            are not incentivized for engaging in on-chain activities or
            utilizing Web3 wallets such as Metamask. Likewise, web3 advertisers
            struggle to connect with on-chain users and execute targeted
            advertisements in a Web3 manner.
          </p>
        </div>
        <div>
          <p className="text-xl md:text-3xl font-semibold mb-3 md:mb-4">
            Solution:
          </p>
          <p>
            WalletX offers a unique solution by providing sponsored gas
            transactions for users during their transactions. In exchange for
            sponsored gas, users will view advertisements from sponsors and earn
            EXP points. These EXP points are convertible to USDT or WAX tokens,
            offering users tangible rewards for their engagement. The
            cornerstone of this solution lies in WalletX's pioneering
            Peer-to-Peer (P2P) advertisement layer, marking the world's first
            implementation of such technology in the Web3 ecosystem.
          </p>
        </div>

        <div>
          <p className="text-xl md:text-3xl  mb-3 md:mb-4">
            Cutting-edge Features:
          </p>
          <div>
            <ul className="list-disc  flex flex-col gap-1 md:gap-2">
              <li>
                <span className="font-semibold">Gasless Transactions: </span>
                Execute transactions across major EVM networks without paying
                gas fees.
              </li>
              <li>
                <span className="font-semibold">Non-Custodial Security: </span>
                Retain complete control over digital assets with WalletX's
                non-custodial security model.
              </li>
              <li>
                <span className="font-semibold">
                  Seamless dApp Connectivity:{" "}
                </span>
                Explore the decentralized web effortlessly with WalletX's
                seamless dApp integration.
              </li>
              <li>
                <span className="font-semibold">Multichain Support: </span>
                Manage assets across multiple blockchain networks seamlessly.
              </li>
              <li>
                <span className="font-semibold">Multi-Wallet Support: </span>
                Manage multiple wallets within the same WalletX extension with
                unique seed phrases.
              </li>
              <li>
                <span className="font-semibold">User Dashboard: </span>
                Access a comprehensive dashboard to track activity, earn EXP
                rewards, and engage with advertisers who sponsored them.
              </li>
              <li>
                <span className="font-semibold">EXP Conversion: </span>
                Get incentivised for doing activities as an early user and earn
                EXPs. Convert your EXP points to USDT or hold for future
                conversion into WAX tokens in October 2024.
              </li>
            </ul>
          </div>
        </div>

        <div>
          <p className="text-xl md:text-3xl font-semibold mb-3 md:mb-4">
            WAX Tokenomics:
          </p>
          <div>
            <ol className="list-decimal flex flex-col gap-1 md:gap-2">
              <li>
                <span className="font-semibold">Fixed Total Supply: </span>
                500 million $WAX
              </li>
              <li>
                <span className="font-semibold">
                  Tokenomics Supply (on smart contract):{" "}
                </span>

                <ol className="list-disc ml-[6%] md:ml-[8%] flex flex-col gap-2 mt-3">
                  <li>
                    June 2024: Pre-seed round for Investors & KOL (5% of Total
                    Supply)
                  </li>
                  <li>
                    October 2024: Conversion of EXPs to $WAX for WalletX users
                    (50% of Total Supply)
                  </li>
                  <li>
                    December 2024: 5% for Community DAO Funds unlocked every 60
                    days (30% of Total Supply)
                  </li>
                  <li>
                    February 2024: 5% for Team Allocations unlocked every 60
                    days (15% of Total Supply)
                  </li>
                </ol>
              </li>
              <li>
                <span className="font-semibold">Fair Launch: </span>
                WAX tokens will be fairly launched from the User Dashboard.
                Early users will receive EXPs for engaging with WalletX
                activities, which can be converted to WAX tokens.
              </li>
              <li>
                <span className="font-semibold">Utility: </span>
                Stake WAX for exclusive benefits and participate in Community
                DAO Funds Governance.
              </li>
            </ol>
          </div>
        </div>

        <div>
          <p className="text-xl md:text-3xl font-semibold mb-4 md:mb-6 text-center mt-2 md:mt-4">
            Join WalletX:
          </p>
          <p>
            Experience the future of smart wallet technology with WalletX. Join
            our community today and redefine your Web3 experience!
          </p>
          <div className="flex relative z-50 gap-8 mt-4 mx-auto w-fit">
            <a href="https://discord.gg/Mc2XAUMvGb" target="_blank">
              <Image
                src={discord}
                className="h-8 w-8 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="discord"
              />
            </a>
            <a href="https://twitter.com/getwalletx" target="_blank">
              <Image
                src={twitter}
                className="h-8 w-8 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="twitter"
              />
            </a>
            <a href="https://t.me/getwalletx" target="_blank">
              <Image
                src={telegram}
                className="h-8 w-8 md:h-10 md:w-10 hover:scale-110 duration-200"
                alt="telegram"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
