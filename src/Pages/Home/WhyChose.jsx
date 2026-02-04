import React from "react";
import Botton from "../../Components/Botton";

const WhyChose = () => {
  return (
    <section className="max-w-screen-3xl container mx-auto py-6 px-4 ">
      <div className="my-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center gap-8 md:gap-10 text-left">
        <div className="">
          <h2 className="text-4xl font-bold">
            Why <br /> Choosing Us
          </h2>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-3">Luxury facilities</h3>
          <p className="text-base mb-2 ">
            The advantage of hiring a workspace with us is that gives you
            comfortable service and all-around facilities.
          </p>
          <Botton text="Learn more" />
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-3">Affordable Price</h3>
          <p className="text-base mb-2 ">
            You can get a workspace of the highst quality at an affordable price
            and still enjoy the facilities that are oly here.
          </p>
          <Botton text="Learn more" />
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-3">Many Choices</h3>
          <p className="text-base mb-2 ">
            We provide many unique work space choices so that you can choose the
            workspace to your liking.
          </p>
          <Botton text="Learn more" />
        </div>
      </div>
    </section>
  );
};

export default WhyChose;
