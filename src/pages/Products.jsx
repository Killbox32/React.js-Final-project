import ProductList from "../components/ProductList";
export default function Products({ onAddToCart }) {
  return (
    <div className="">
      <ProductList onAddToCart={onAddToCart}/>
    </div>
  );
}