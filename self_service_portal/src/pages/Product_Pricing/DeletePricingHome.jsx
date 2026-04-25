import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PricingCard from "../../components/PricingCard";

function DeletePricingHome() {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/pricing-plans")
      .then(res => res.json())
      .then(setPricingPlans);
  }, []);

  const handleDelete = async (pricingPlanId) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Pricing Plan ${pricingPlanId}?`
    );

    if (!confirmed) return;

    await fetch(
      `http://localhost:8080/api/pricing-plans/delete/${pricingPlanId}`,
      { method: "DELETE" }
    );

    alert(`✅ Pricing Plan ${pricingPlanId} deleted`);
    setPricingPlans(prev =>
      prev.filter(p => p.pricingPlanId !== pricingPlanId)
    );
  };

  const filtered = searchId
    ? pricingPlans.filter(p =>
        String(p.pricingPlanId).includes(searchId)
      )
    : pricingPlans;

  return (
    <>
      <h3 className="page-title">Delete Pricing Plan</h3>

      <input
        className="search-input"
        placeholder="Search by Pricing Plan ID"
        value={searchId}
        onChange={e => setSearchId(e.target.value)}
      />

      <div className="product-card-grid">
        {filtered.map(plan => (
          <PricingCard
            key={plan.pricingPlanId}
            plan={plan}
            onClick={() =>
              navigate(`/product-pricing-plans/delete-pricing/${plan.pricingPlanId}`)
            }
            showDelete
            onDelete={() => handleDelete(plan.pricingPlanId)}
          />
          
        ))}
      </div>
    </>
  );
}

export default DeletePricingHome;
