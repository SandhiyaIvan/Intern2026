import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PricingCard from "../../components/PricingCard";
import "../../styles/UpdateProductHome.css";

function UpdatePricingHome() {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/pricing-plans")
      .then(res => res.json())
      .then(setPricingPlans);
  }, []);

  const filtered = searchId
    ? pricingPlans.filter(p =>
      String(p.pricingPlanId).includes(searchId)
    )
    : pricingPlans;

  return (
    <>
      <h3 className="page-title">Update Pricing Plan</h3>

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
              navigate(`/product-pricing-plans/update-pricing/${plan.pricingPlanId}`)
            }
          />
        ))}
      </div>
    </>
  );
}

export default UpdatePricingHome;
