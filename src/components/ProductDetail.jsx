import React from "react";

const ProductDetail = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white w-[600px] rounded-2xl shadow-lg overflow-hidden relative p-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl"
        >
          ✖
        </button>

        {/* Product Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-contain rounded-lg"
          />

          {/* Details */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-900">{product.title}</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
            
            {/* Rating */}
            <p className="text-yellow-500 font-medium">
              ⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)
            </p>

            {/* Price & Button */}
            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-gray-900">${product.price}</span>
              <button
                onClick={() => onAddToCart(product)}
                className="bg-gray-900 text-white px-6 py-2 rounded-xl hover:bg-gray-800 transition duration-300 font-medium flex items-center gap-2 shadow-md"
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
