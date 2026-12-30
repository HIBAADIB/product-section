import ProductSection from "./components/ProductSection.jsx";
import products from "./data/products.js";

function App() {
  return (
    <main>
      <ProductSection products={products} />
    </main>
  );
}

export default App;
