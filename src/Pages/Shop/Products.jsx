import React, { useState } from "react";
import { products } from "../../Utils/Products";
import ProductCard from "./ProductCard";
import btnIcon from "../../assets/button-icon.png";

const Products = ({ headLine }) => {
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);
  const filterProducts = products.filter(
    (product) => product.category === selectedCategory,
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };
  // console.log(filterProducts);

  return (
    <div className="max-w-screen-3xl container mx-auto py-6 px-4 ">
      <div>
        <h2 className="text-4xl font-bold text-center my-8 text-bermuda">
          {headLine}
        </h2>
        {/* category */}
        <div className="bg-[#b5aeae] max-w-md mx-auto sm:rounded-full md:p-2 py-4 ">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4);
                }}
                className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-amber-600 hover:text-white transition-colors ${selectedCategory === category ? "bg-white text-amber-500" : "text-black/80"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 gap-6">
          {filterProducts.slice(0, visibleProducts).map((product, index) => (
            <ProductCard key={index} product={product}></ProductCard>
          ))}
        </div>
        {/* load more products */}
        {visibleProducts < filterProducts.length && (
          <div className="flex items-center justify-center mt-8 ">
            <button
              onClick={loadMoreProducts}
              className="text-base font-bold text-orange-400 flex items-center gap-1"
            >
              View All
              <img src={btnIcon} alt="btn icon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
