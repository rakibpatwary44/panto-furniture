import React from "react";
import bannerImg from "../../assets/banner.png";
import { FaSearch } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      className=" h-screen bg-cover  bg-center relative text-white "
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="md:pt-34 pt-12 text-center md:space-y-4 md:w-1/2 mx-auto">
        <h1 className="text-4xl lg:leading-tight leading-11 lg:text-6xl text-center font-medium">
          Make your interior more minimalistic & modern
        </h1>
        <p className="text-xl font-normal lg:w-100 mx-auto">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>
        <div className="relative inline-block z-30  ">
          <input
            type="text"
            placeholder="Search furniture"
            className="w-full lg:w-80 px-6 py-2 placeholder:text-white rounded-full bg-white/20 border border-gray-400 focus:outline-none mt-1"
          />
          <div className="absolute top-2 right-4 text-black bg-amber-400 rounded-full p-2 cursor-pointer ">
            <FaSearch size={16} />
          </div>
        </div>
      </div>
      {/* bottom blur eff */}
      <div className="absolute inset-x-3 bottom-0 h-3/4 -mb-4 bg-gradient-to-t from-white via-transparent to-transparent blur-sm "></div>
    </section>
  );
};

export default Hero;
