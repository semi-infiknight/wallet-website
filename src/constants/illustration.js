import multichain from "../assets/illustrationsEmpty2/multichain.png";
import gasless from "../assets/illustrationsEmpty2/gassless.png";
import dappConnection from "../assets/illustrationsEmpty2/dapp-connection.png";
import smartWallet from "../assets/illustrationsEmpty2/smart-wallets.png";
import stateOfArt from "../assets/illustrationsEmpty2/state-of-art.png";

// import multichain from "../assets/illustrations/multichain.png";
// import gasless from "../assets/illustrations/gassless.png";
// import dappConnection from "../assets/illustrations/dapp-connection.png";
// import smartWallet from "../assets/illustrations/smart-wallets.png";
// import stateOfArt from "../assets/illustrations/state-of-art.png";

// import multichainEmpty from "../assets/illustrationsEmpty/multichain-empty.png";
// import gaslessEmpty from "../assets/illustrationsEmpty/gassless-empty.png";
// import dappConnectionEmpty from "../assets/illustrationsEmpty/dapp-connection-empty.png";
// import smartWalletEmpty from "../assets/illustrationsEmpty/smart-wallets-empty.png";
// import stateOfArtEmpty from "../assets/illustrationsEmpty/state-of-art-empty.png";

const illustrations = [
  {
    id: "multichainWallet",
    image: multichain,
    name: "Multi-Chain Wallet",
    about: [
      "Effortlessly manage your assets across multiple EVM chains with just a click!",
      "Coming Soon: Unlock the full DeFi potential by swapping and bridging your assets across chains effortlessly.",
      "WalletX also allows you to have multiple wallets in the same extension each with their own seed phrase and independent wallet! This allows you greater flexibility to export or import your wallet!",
    ],
    css: "lg:mb-[-3em]",
    imgCss: "",
    imgTranslate: "image-translate-css",
    eyeCss: "top-[30%] left-[42%] gap-2 rotate-[-12deg]",
    eyeBall: "!justify-end !p-1 !items-end",
  },
  {
    id: "gaslessTransactions",
    image: gasless,
    name: "Gasless Transactions",
    about: [
      "Enjoy the freedom of transacting onchain without paying any gas fee! WalletX allows you to simply watch a short ad and forget about gas fees forever!",
      "Tired of transferring gas from other addresses? Feeling of getting doxed when using burner wallets? Worry no more!",
      "WalletX also allows web3 developers to do gasless transactions on EVM testnets without watching ads! Now developers do not need to worry about finding faucets for their testing!",
      "Don’t want to watch ads?  WalletX allows you to pay gas fee using any token of your choice!",
    ],
    css: " lg:mb-[5em]",
    imgCss: "",
    imgTranslate: "lg:left-[15vw]",
    eyeCss: "top-[27%] left-[43%] gap-3 rotate-[16deg]",
    eyeBall: "!justify-start !p-2 !items-end",
  },
  {
    id: "fingerprintAuth",
    image: stateOfArt,
    name: "Fingerprint Authentication",
    about: [
      "WalletX uses passkeys to authenticate the user and to sign transactions! This means you can connect your fingerprint from your laptop or phone to approve transactions!",
      "No need to remember the password to login into your extension! Your fingerprint can become your passkey!",
      "WalletX is non-custodial and your assets are always completely in your control",
    ],
    css: "lg:ml-[-2em] lg:mb-[-8em] ",
    imgCss: "lg:p-6",
    imgTranslate: "lg:left-[15vw]",
    eyeCss: "top-[27%] left-[14%] gap-3 rotate-[-16deg]",
    eyeBall: "!justify-end p-2 !items-start",
  },
  {
    id: "batchTransactions",
    image: smartWallet,
    name: "Batch Transactions",
    about: [
      "WalletX allows you to batch your transactions! You can send multiple tokens to multiple users in one transaction! Imagine that!",
      "Built on ERC-4337 Account Abstraction, WalletX has “Smart Wallet Addresses” which allows you to get greater security and more flexibility from your WalletX extension!",
    ],
    css: "lg:ml-[-1em] lg:mb-[5em]",
    imgCss: "",
    imgTranslate: "lg:left-[20vw]",
    eyeCss: "top-[36%] left-[24%] gap-3 rotate-[-14deg]",
    eyeBall: "!p-1 !justify-start",
  },
  {
    id: "dappIntegrations",
    image: dappConnection,
    name: "DApp Integrations",
    about: [
      "WalletX can seamlessly be connected to your favourite DApp to explore the web3 ecosystem!",
      "We are working to get more and more DApps to support WalletX, but if you want a certain DApp to be supported then please send us a suggestion in our Discord! Join Discord button",
    ],
    css: " lg:mb-[-6em]",
    // imgCss: "max-h-[17em]",
    imgCss: "max-h-[9em] md:max-h-[11rem] lg:max-h-[15rem]",
    imgTranslate: "lg:left-[20vw]",
    eyeCss: "top-[36%] left-[30%] gap-1 rotate-[10deg]",
    eyeBall: "!justify-start !p-1 ",
  },
];

export default illustrations;
