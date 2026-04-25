

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../components/ProductCard";
import "../../styles/UpdateProductHome.css";

function UpdateProductHome() {
  const [products, setProducts] = useState([]);
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  const filtered = searchId
    ? products.filter(p => String(p.productId).includes(searchId))
    : products;

  return (
    <>
      <h3 className="page-title">Update Product</h3>

      <input
        className="search-input"
        placeholder="Search by Product ID"
        value={searchId}
        onChange={e => setSearchId(e.target.value)}
      />

      <div className="product-card-grid">
        {filtered.map(product => (
          <ProductCard
            key={product.productId}
            product={product}
            onClick={() => navigate(`/product-specification/update-product/${product.productId}`)}
          />
        ))}
      </div>
    </>
  );
}

export default UpdateProductHome;