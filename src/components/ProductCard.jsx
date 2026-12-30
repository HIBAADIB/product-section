function ProductCard({ product }) {
  const { name, price, image, inStock, onSale } = product;

  return (
    <article className="card">
      <div className="card-media">
        <img src={image} alt={name} />
        <div className="badges">
          {onSale && <span className="badge sale">SALE</span>}
          {!inStock && <span className="badge out">OUT OF STOCK</span>}
        </div>
      </div>
      <div className="card-body">
        <h2>{name}</h2>
        <div className="card-row">
          <p className="price">{price} MAD</p>
          <p className={inStock ? "status available" : "status unavailable"}>
            {inStock ? "In stock" : "Currently unavailable"}
          </p>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
