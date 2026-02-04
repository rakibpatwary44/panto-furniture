import React from "react";
import { getImgUrl } from "../../Utils/getImageURL";
import Rating from "../../Components/Rating";
import { FaPlus } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { name, category, price, rating, imageUrl } = product;
  return (
    <div>
      <div className="bg-[#f5e7e7] mt-7">
        <img src={getImgUrl(`${imageUrl}`)} alt="" />
      </div>
      <div className="bg-white dark:bg-black shadow-sm opacity-70 mt-3">
        <h4 className="text-base mb-1">{category}</h4>
      </div>
      <div className="">
        <h1 className="font-semibold text-[20px]">{name}</h1>
        <Rating rating={rating} />
      </div>
      <div className="mt-7 flex items-center justify-between ">
        <p className="text-black font-bold text-lg dark:text-white">
          <sup>$</sup> <span>{price}</span>
        </p>
        <button className="bg-black text-white rounded-full p-2 mr-5 hover:bg-blue-400">
          <FaPlus />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
