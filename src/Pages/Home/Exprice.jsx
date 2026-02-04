import React from "react";
import expImg from "../../assets/expricences.png";
import Botton from "../../Components/Botton";

const Exprice = () => {
  return (
    <section className="max-w-screen-3xl container mx-auto py-6 px-4 my-24 flex flex-col md:flex-row items-center justify-between md:gap-15 gap-5">
      <div className="md:w-1/2 md:h-[420px]">
        <img src={expImg} alt="" className="w-full h-full" />
      </div>
      <div className="md:w-1/2 mx-auto">
        <h3 className="uppercase text-lg font-semibold text-amber-400 mb-3">
          experiences
        </h3>
        <h1 className="text-3xl capitalize font-bold mb-4 md:w-1/2">
          we provide you the best experience
        </h1>
        <p className="text-black/90 mb-4">
          You don’t have to worry about the result because all of these
          interiors are made by people who are professionals in their fields
          with an elegant and lucurious style and with premium quality materials
        </p>
        <Botton text="More Info" />
      </div>
    </section>
  );
};

export default Exprice;
