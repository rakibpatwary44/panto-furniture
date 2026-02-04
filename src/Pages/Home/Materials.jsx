import React from "react";
import Botton from "../../Components/Botton";
import MatrilImg from "../../assets/material1.png";
import MatrilImg2 from "../../assets/material2.png";
import MatrilImg3 from "../../assets/material3.png";

const Materials = () => {
  return (
    <section className="max-w-screen-3xl md:flex-row items-center justify-between flex-col container mx-auto py-6 px-4 my-24 flex gap-5 md:gap-15 ">
      <div className="md:w-1/2 mx-auto">
        <h3 className="uppercase text-lg font-semibold text-amber-400 mb-3">
          Materials
        </h3>
        <h1 className="text-3xl capitalize font-bold mb-4 md:w-1/2">
          Very serious materials for making furniture
        </h1>
        <p className="text-black/90 mb-4">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price
        </p>
        <Botton text="More Info" />
      </div>
      <div className="md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center">
        <div className="">
          <img src={MatrilImg} alt="" className="" />
          <img src={MatrilImg2} alt="" className="" />
        </div>

        <div className="md:col-span-2 col-span-1">
          <img src={MatrilImg3} alt="" className=" w-full md:-[500px]" />
        </div>
      </div>
    </section>
  );
};

export default Materials;
