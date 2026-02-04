import React from "react";
import Hero from "./Hero";
import WhyChose from "./WhyChose";
import Products from "../Shop/Products";
import Exprice from "./Exprice";
import Materials from "./Materials";
import Testimonials from "./Testimonials";

const Home = () => {
  return (
    <>
      <Hero />
      <WhyChose />
      <Products headLine="Best Selling Product" />
      <Exprice />
      <Materials />
      <Testimonials/>
    </>
  );
};

export default Home;
