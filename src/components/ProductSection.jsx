import ProductCard from "./ProductCard.jsx";

function ProductSection({ products }) {
  return (
    <section className="product-section">
      <h1>Featured products</h1>
      <p className="subtitle">Everyday tech and accessories for your desk and bag.</p>

      {products.length === 0 ? (
        <p className="empty">No products available yet. Please check back soon.</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductSection;
