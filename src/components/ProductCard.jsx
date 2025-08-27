import React from "react";

const ProductCard = ({ img, title, price, description, onAddToCart }) => {
  return (
    <div className="w-[360px] bg-white rounded-2xl shadow-lg overflow-hidden font-sans border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      
      {/* Product Image */}
      <div className="relative w-full h-[280px] overflow-hidden group">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
        />
        {/* Tag */}
        <span className="absolute top-4 left-4 bg-black/80 text-white text-xs font-semibold px-3 py-1 rounded-full">
          NEW
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col gap-3">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          <button
            onClick={onAddToCart}
            className="bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition duration-300 font-medium flex items-center gap-2 shadow-md"
          >
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
