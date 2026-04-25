import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePricingPlans } from "./usePricingPlans";
import "../../styles/CreateProduct.css";
import "../../styles/DeleteProduct.css";

function DeleteProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const { pricingPlans, hasPricingPlans } = usePricingPlans();


  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${productId}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then(data => {
        setProduct({
          ...data,
          productPortfolio: data.productPortfolio ?? "",
          businessUnit: data.businessUnit ?? "",
          businessModel: data.businessModel ?? "",
          productLineCategory: data.productLineCategory ?? "",
          currency: data.currency ?? "",
          assetLevel: data.assetLevel ?? "",
          pricingPlanId: data.pricingPlanId ?? "",
          effectiveStartDate: data.effectiveStartDate ?? "",
          effectiveEndDate: data.effectiveEndDate ?? "",
          isUsageBased: !!data.isUsageBased,
          isVolumeBased: !!data.isVolumeBased,
          isTiered: !!data.isTiered,
          discountApplicable: !!data.discountApplicable,
          refundAllowed: !!data.refundAllowed,
          isProrated: !!data.isProrated,
          isInterpolation: !!data.isInterpolation,
          isAutoRenewal: !!data.isAutoRenewal
        });
      })
      .catch(() => alert("❌ Failed to load product"));
  }, [productId]);

  if (!product) return null;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Product ID ${productId}?`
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
    navigate("/product-specification/delete-product");
  };

  return (
    <div className="create-product-page">
      <h3 className="page-title">Delete Product</h3>

      <div className="form-card">
        <div className="form-grid">

          <ReadOnly label="Product Portfolio" value={product.productPortfolio} />
          <ReadOnly label="Business Unit" value={product.businessUnit} />
          <ReadOnly label="Business Model" value={product.businessModel} />
          <ReadOnly label="Product Line Name" value={product.productLineName} />
          <ReadOnly label="Product Line Category" value={product.productLineCategory} />
          <ReadOnly label="Product Line Code" value={product.productLineCode} />
          <ReadOnly label="Product Line Description" value={product.productLineDescription} />
          <ReadOnly label="Currency" value={product.currency} />
          <ReadOnly label="Asset Level" value={product.assetLevel} />
          <ReadOnly label="Effective Start Date" value={product.effectiveStartDate} />
          <ReadOnly label="Effective End Date" value={product.effectiveEndDate} />
          {hasPricingPlans && (
            <div className="form-group readonly">
              <label>Pricing Plan</label>
              <input
                value={
                  pricingPlans.find(p => p.pricingPlanId === product.pricingPlanId)
                    ?.pricingPlanName || ""
                }
                disabled
              />
            </div>
          )}

        </div>
      </div>

      <div className="form-card">
        <h4>Product Characteristics / Attributes</h4>
        <ul className="readonly-list">
          {Object.entries({
            "Is Usage Based": product.isUsageBased,
            "Is Volume Based": product.isVolumeBased,
            "Is Tiered": product.isTiered,
            "Discount Applicable": product.discountApplicable,
            "Refund Allowed": product.refundAllowed,
            "Is Prorated": product.isProrated,
            "Is Interpolation": product.isInterpolation,
            "Is Auto Renewal": product.isAutoRenewal
          }).map(([label, value]) => (
            <li key={label}>
              {label}: <strong>{value ? "Yes" : "No"}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="form-actions">
        <button className="delete-confirm-btn" onClick={handleDelete}>
          🗑 Delete Product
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

export default DeleteProduct;