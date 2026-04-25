import "../styles/ProductCard.css";

function ProductCard({ product, onClick, showDelete = false, onDelete }) {
  return (
    <div className="product-card">
      {/* LEFT: Card content */}
      <div className="product-card-body" onClick={onClick}>
        <h4 className="product-title">{product.productLineName}</h4>

        <div className="product-meta">
          <p><strong>ID:</strong> {product.productId}</p>
          <p>{product.businessUnit}</p>
          <p>{product.productLineCategory}</p>
        </div>
      </div>

      {/* RIGHT: Actions */}
      {showDelete && (
        <div className="product-card-actions">
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation(); // prevent card click
              onDelete();
            }}
          >
            🗑 Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;