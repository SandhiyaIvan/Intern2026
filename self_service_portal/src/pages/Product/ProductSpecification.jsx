import { useNavigate, Outlet } from "react-router-dom";
import "../../styles/ProductSpecification.css";

function ProductSpecification() {
  const navigate = useNavigate();

  return (
    <div className="prod-spec-container">
        <h3 className="page-title">Product Specification</h3>

        <div className="actions-card">
          <button
            className="btn btn-neutral"
            onClick={() => navigate("create-product")}
          >
            <span className="icon">＋</span>
            Create new product
          </button>

          <button
            className="btn btn-neutral"
            onClick={() => navigate("update-product")}
          >
            <span className="icon">✎</span>
            Update product
          </button>

          <button
            className="btn btn-neutral"
            onClick={() => navigate("delete-product")}
          >
            <span className="icon">🗑</span>
            Delete product
          </button>
        </div>

        {/* Nested routes will render here */}
        <Outlet />
    </div>
  );
}

export default ProductSpecification;
