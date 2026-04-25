import { useNavigate, Outlet } from "react-router-dom";
import "../../styles/ProductSpecification.css";

function ProductPricingPlans() {
  const navigate = useNavigate();

  return (
    <div className="prod-spec-container">
      <h3 className="page-title">Product Pricing Plans</h3>

      <div className="actions-card">
        <button
          className="btn btn-neutral"
          onClick={() => navigate("create-pricing")}
        >
          <span className="icon">＋</span>
          Create pricing plan
        </button>

        <button
          className="btn btn-neutral"
          onClick={() => navigate("update-pricing")}
        >
          <span className="icon">✎</span>
          Update pricing plan
        </button>

        <button
          className="btn btn-neutral"
          onClick={() => navigate("delete-pricing")}
        >
          <span className="icon">🗑</span>
          Delete pricing plan
        </button>
      </div>

      {/* ✅ Nested routes (Create / Update / Delete Pricing) render here */}
      <Outlet />
    </div>
  );
}

export default ProductPricingPlans;
