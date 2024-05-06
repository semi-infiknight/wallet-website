import multichain from "../assets/illustrations/multichain.png"
import gasless from "../assets/illustrations/gassless.png"
import dappConnection from "../assets/illustrations/dapp-connection.png"
import smartWallet from "../assets/illustrations/smart-wallets.png"
import stateOfArt from "../assets/illustrations/state-of-art.png"

const illustrations = [
    {
      id: "multichain",
      image: multichain,
      name: "MultiChain",
      about:
        "Transcend blockchain boundaries and effortlessly manage your assets across multiple chains. Unlock the full potential of DecentralizedFinance (Defi) by swapping and bridging your assets across chains effortlessly.",
      css: "lg:mb-[-5em]",
      imgCss: "",
      imgTranslate: "lg:left-[20vw]"
    },
    {
      id: "gasless",
      image: gasless,
      name: "Gasless",
      about:
        "Enjoy the freedom of transacting onchain gasless using our cutting edge ad driven solution",
      css: "lg:ml-[-4em] lg:mb-[5em]",
      imgCss: "",
      imgTranslate: "lg:left-[15vw]"
    },
    {
      id: "stateOfArt",
      image: stateOfArt,
      name: "State of Art",
      about:
        "WalletX uses passkeys to authenticate the user and to sign transactions ensuring that your wallet is non-custordial and your assets are completely in your control",
      css: "lg:ml-[-6em] lg:mb-[-8em] ",
      imgCss: "lg:p-6",
      imgTranslate: "lg:left-[15vw]"
    },
    {
      id: "smartwallet",
      image: smartWallet,
      name: "Smart Wallet",
      about:
        "Your wallets are built on top of ERC4337 (Account Abstraction) enabling you to batch your transactions and pay for transactoins using the ERC20 token of your choice along with many other features.",
      css: "lg:ml-[-4em] lg:mb-[5em]",
      imgCss: "",
      imgTranslate: "lg:left-[20vw]"
    },
    {
      id: "dappConnection",
      image: dappConnection,
      name: "Dapp Connection",
      about:
        "WalletX being a browser extension wallet allows you to seamlessly connect  to your favourite dApps and explore the depths of the web3 ecosystem.",
      css: "lg:ml-[-3em] lg:mb-[-5em]",
      imgCss: "max-h-[9em] md:max-h-[11rem] lg:max-h-[15rem]",
      imgTranslate: "lg:left-[20vw]"
    },
  ];

  export default illustrations;