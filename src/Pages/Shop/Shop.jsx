import React from "react";
import banner from "../../assets/banner.png";
import Products from "./Products";

const Shop = () => {
  return (
    <section className="min-h-screen">
      {/* banner */}
      <div
        className="relative w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white "
        style={{ backgroundImage: `url(${banner})` }}
      >
        <h1 className="text-4xl font-bold">Shop Our Product</h1>
      </div>
      <Products headLine='Best Products'/>
    </section>
  );
};

export default Shop;
