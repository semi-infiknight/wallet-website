import React from "react";
import team from "../constants/team";
import { motion } from "framer-motion";

const About = ({ name }) => {
  const member = team.find((obj) => obj.name === name);
  function handleClick(event) {
    event.stopPropagation();
}

  return (
    <motion.div
    onClick={handleClick}
      initial={{ opacity: 0, scale: 0.90 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 , bottom: [0, 30,60,90, 0], position: "absolute" , scale: 0.90}}
      transition={{ duration: 0.3 }}
      className="text-lg w-[90%] md:w-[70%] lg:w-[50%]  bg-white bg-opacity-30 text-white border border-white p-4 rounded-3xl"
    >
      <p className="text-xl font-semibold mb-4 text-shadow">
        {member && member.domain}
      </p>
      <p className="text-lg">{member && member.about}</p>
    </motion.div>
  );
};

export default About;