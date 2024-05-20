import React from "react";
import team from "../constants/team";
import { motion } from "framer-motion";
import Image from "next/image";
import twitter from "../assets/socials/twitter.svg";
import linkedin from "../assets/socials/linkedin.svg";

const About = ({ name }) => {
  const member = team.find((obj) => obj.name === name);
  function handleClick(event) {
    event.stopPropagation();
  }

  return (
    <motion.div
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        bottom: [0, 30, 60, 90, 0],
        position: "absolute",
        scale: 0.9,
      }}
      transition={{ duration: 0.3 }}
      className="text-lg w-[90%] md:w-[70%] lg:w-[50%]  bg-white bg-opacity-30 text-white border border-white p-4 rounded-xl md:rounded-2xl lg:rounded-2xl overflow-x-hidden"
    >
      <p className="text-xl font-semibold mb-4 ">{member && member.domain}</p>
      <p className="text-lg">{member && member.about}</p>
      <div className="flex gap-4 mt-6">
        <a href={member && member.twitter} target="_blank">
          <Image
            className="h-7 w-fit"
            src={twitter}
            alt={member.twitter || "twitter"}
          />
        </a>
        <a href={member && member.linkedin}>
          <Image
            className="h-7 w-fit"
            src={linkedin}
            alt={member.linkedin || "linkedin"}
          />
        </a>
      </div>
    </motion.div>
  );
};

export default About;
