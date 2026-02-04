import React from "react";
import btnIcon from "../assets/button-icon.png";

const Botton = ({ text }) => {
  return (
    <button className="text-sm text-orange-400 flex items-center gap-1">
      {text}
      <img src={btnIcon} alt="btn icon" />
    </button>
  );
};

export default Botton;
