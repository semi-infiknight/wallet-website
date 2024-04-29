import multichain from "../assets/cropped/multichain.png";
import stateOfArt from "../assets/cropped/state-of-art.png";

export const MULTI_CHAIN = "multichain";
export const STATE_OF_ART = "stateOfArt";

export const chainWiseData: { [key: string]: any } = {
  [MULTI_CHAIN]: {
    title: "Multi chain",
    description: `Developers of the Aave Protocol, which allows users to supply
                and borrow a wide range of digital assets without
                intermediaries, and Aave.com, an easy way to directly interact
                with the protocol and community. Surfaces`,
    logo: multichain,
  },
  [STATE_OF_ART]: {
    title: "State of Art",
    description: `Developers of the Aave Protocol, which allows users to supply
                and borrow a wide range of digital assets without
                intermediaries, and Aave.com, an easy way to directly interact
                with the protocol and community. Surfaces`,
    logo: stateOfArt,
  },
};
