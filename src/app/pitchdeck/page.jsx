"use client";

import React, { useState } from "react";
import styles from "./pitchdeck.module.css";

const page = () => {
  const [password, setPassword] = useState("");
  const [showDeck, setShowDeck] = useState(false);

  const allowPitchDeck = () => {
    if (password === process.env.NEXT_PUBLIC_PITCH_DECK_ACCESS_CODE)
      setShowDeck(true);
    else return;
  };
  return (
    <>
      {showDeck ? (
        <iframe
          className={styles.iFrame}
          src="https://docs.google.com/presentation/d/e/2PACX-1vSSr0c-KkQMmddGisb-DueafAacEDhIXsliuPuLF82KpUsJJTfuWIoh7xrkr4riqw/embed?start=true&loop=true&delayms=5000"
          frameBorder="0"
          width="1920"
          height="1109"
          allowFullScreen={true}
        ></iframe>
      ) : (
        <div className="flex justify-center items-center min-h-screen w-full bg-black text-white bg-black">
          <form
            className="flex justify-center items-center flex-col gap-4"
            onSubmit={allowPitchDeck}
          >
            <input
              className="p-2 text-black"
              type="text"
              placeholder="Access code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button>
              <p className="p-1 px-4 border-white rounded-md border-2">
                Submit
              </p>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default page;
