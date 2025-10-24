import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="border rounded-lg shadow-sm hover:shadow-md transition p-4 bg-white">
      <img
        src={product.image || "https://via.placeholder.com/200"}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800 truncate">
        {product.name}
      </h3>
      <p className="text-gray-500 text-sm mt-1 mb-2 line-clamp-2">
        {product.description}
      </p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-indigo-600 font-bold">${product.price}</span>
        <button
          onClick={handleAddToCart}
          className="bg-indigo-600 text-white text-sm px-3 py-1 rounded-lg hover:bg-indigo-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
