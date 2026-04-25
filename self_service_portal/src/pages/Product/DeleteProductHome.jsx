import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../components/ProductCard";

function DeleteProductHome() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete product ID ${productId}?`
    );

    if (!confirmed) return;

    const res = await fetch(
      `http://localhost:8080/api/products/delete/${productId}`,
      { method: "DELETE" }
    );

    if (!res.ok) {
      alert("❌ Failed to delete product");
      return;
    }

    alert(`✅ Product ${productId} deleted successfully`);
    setProducts(prev => prev.filter(p => p.productId !== productId));
  };

  const filtered = searchId
    ? products.filter(p => String(p.productId).includes(searchId))
    : products;

  return (
    <>
      <h3 className="page-title">Delete Product</h3>

      <input
        className="search-input"
        placeholder="Search by Product ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />

      <div className="product-card-grid">
        {filtered.map(product => (
          <ProductCard
            key={product.productId}
            product={product}
            onClick={() =>
              navigate(`/product-specification/delete-product/${product.productId}`)
            }
            showDelete
            onDelete={() => handleDelete(product.productId)}
          />
        ))}
      </div>
    </>
  );
}

export default DeleteProductHome;