import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/CreateProduct.css";
import "../../styles/DeleteProduct.css";

function DeletePricing() {
  const { pricingPlanId } = useParams();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/pricing-plans/${pricingPlanId}`)
      .then(res => res.json())
      .then(setPlan);
  }, [pricingPlanId]);

  if (!plan) return null;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Pricing Plan ${pricingPlanId}?`
    );

    if (!confirmed) return;

    await fetch(
      `http://localhost:8080/api/pricing-plans/delete/${pricingPlanId}`,
      { method: "DELETE" }
    );

    alert("✅ Pricing Plan deleted");
    navigate("/product-pricing-plans/delete-pricing");
  };

  return (
    <div className="create-product-page">
      <h3 className="page-title">Delete Pricing Plan</h3>

      <div className="form-card">
        <div className="form-grid">
          <ReadOnly label="Pricing Plan Name" value={plan.pricingPlanName} />
          <ReadOnly label="Customer / Account ID" value={plan.customerAccountId} />
          <ReadOnly label="Pricing Model" value={plan.pricingModel} />
          <ReadOnly label="Pricing Currency" value={plan.pricingCurrency} />
          <ReadOnly label="Plan Start Date" value={plan.planStartDate} />
          <ReadOnly label="Plan End Date" value={plan.planEndDate} />
        </div>
      </div>

      <div className="form-actions">
        <button className="delete-confirm-btn" onClick={handleDelete}>
          🗑 Delete Pricing Plan
        </button>
      </div>
    </div>
  );
}

function ReadOnly({ label, value }) {
  return (
    <div className="form-group readonly">
      <label>{label}</label>
      <input value={value} disabled />
    </div>
  );
}

export default DeletePricing;
