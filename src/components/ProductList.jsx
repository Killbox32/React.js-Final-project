import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";

const ProductList = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p className="text-center text-lg mt-10 text-gray-600">Loading products...</p>;

  return (
    <div className="w-4/5 mx-auto my-10">
      <h1 className="text-6xl font-bold mb-20 text-black text-center">Our Products</h1>
      
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} onClick={() => setSelectedProduct(product)}>
            <ProductCard
              img={product.image}
              title={product.title}
              price={product.price}
              description={product.description}
              rating={product.rating.rate}
              onAddToCart={() => onAddToCart(product)}
            />
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
};

export default ProductList;
