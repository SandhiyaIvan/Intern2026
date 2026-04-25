import { useEffect, useState } from "react";

export function usePricingPlans() {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/pricing-plans")
      .then(res => res.json())
      .then(data => {
        setPricingPlans(data || []);
        setLoading(false);
      })
      .catch(() => {
        setPricingPlans([]);
        setLoading(false);
      });
  }, []);

  return {
    pricingPlans,
    loading,
    hasPricingPlans: pricingPlans.length > 0
  };
}