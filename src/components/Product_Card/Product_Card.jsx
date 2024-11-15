import React from "react";
const Product_Card = ({ product }) => {
  return (
    <div
      className="p-5 flex justify-center items-center border-2 rounded-lg gap-4 hover:shadow-md duration-300 hover:shadow-green-300"
    >
      <div className="flex items-center justify-center">
        <img className="w-64" src={product?.ProductImage} alt="" />
      </div>
      <div>
    </div>
  );
};

export default Product_Card;