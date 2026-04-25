import "../styles/ProductCard.css";

function PricingPlanCard({ plan, onClick, showDelete = false, onDelete }) {
  return (
    <div className="product-card">
      {/* LEFT */}
      <div className="product-card-body" onClick={onClick}>
        <h4 className="product-title">{plan.pricingPlanName}</h4>

        <div className="product-meta">
          <p>
            <strong>ID:</strong> {plan.pricingPlanId}
          </p>
          <p>{plan.customerAccountId}</p>
          <p>
            {plan.pricingModel} ({plan.pricingCurrency})
          </p>
          {plan.status && (
            <p style={{ fontWeight: 600 }}>{plan.status}</p>
          )}
        </div>
      </div>

      {/* RIGHT ACTION */}
      {showDelete && (
        <div className="product-card-actions">
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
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

export default PricingPlanCard;
