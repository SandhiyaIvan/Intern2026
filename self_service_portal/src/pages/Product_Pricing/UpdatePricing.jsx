import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../styles/CreateProduct.css";

function UpdatePricing() {
  const { pricingPlanId } = useParams();

  const [originalData, setOriginalData] = useState(null);
  const [formData, setFormData] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  /* =====================================================
     FETCH PRICING PLAN (READ CONTRACT)
  ===================================================== */
  useEffect(() => {
    fetch(`http://localhost:8080/api/pricing-plans/${pricingPlanId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch pricing plan");
        return res.json();
      })
      .then((data) => {
        const normalized = {
          pricingPlanId: data.pricingPlanId,

          pricingPlanName: data.pricingPlanName ?? "",
          customerAccountId: data.customerAccountId ?? "",

          productLine: data.productLine ?? "",
          businessModel: data.businessModel ?? "",
          billingChargesCategory: data.billingChargesCategory ?? "",
          billingTerm: data.billingTerm ?? "",
          assetLevel: data.assetLevel ?? "",

          pricingCurrency: data.pricingCurrency ?? "",
          pricingModel: data.pricingModel ?? "",

          planStartDate: data.planStartDate ?? "",
          planEndDate: data.planEndDate ?? "",

          status: data.status ?? "DRAFT",
          version: data.version ?? 1
        };


        console.log("🟢 ORIGINAL PRICING JSON", normalized);

        setOriginalData(normalized);
        setFormData(normalized);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load pricing plan");
      });
  }, [pricingPlanId]);

  if (!formData) return null;

  /* =====================================================
     CHANGE HANDLER (WRITE CONTRACT)
  ===================================================== */
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updated = {
      ...formData,
      [name]: value
    };

    setFormData(updated);
    setIsDirty(JSON.stringify(updated) !== JSON.stringify(originalData));
  };

  /* =====================================================
     SUBMIT UPDATE
  ===================================================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }

    const payload = {
      ...formData,
      employeeId: "EMP999" // optional audit
    };

    console.log("🟡 EDITED PRICING JSON", formData);
    console.log("🔵 PAYLOAD SENT TO BACKEND", payload);

    const response = await fetch(
      `http://localhost:8080/api/pricing-plans/update/${pricingPlanId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      alert("❌ Pricing update failed");
      return;
    }

    alert("✅ Pricing Plan updated successfully");

    setOriginalData(formData);
    setIsDirty(false);
  };

  return (
    <div className="create-product-page">
      <h3 className="page-title">Update Pricing Plan</h3>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={submitted ? "form-submitted" : ""}
      >
        <div className="form-card">
          <div className="form-grid">

            <div className="form-group">
              <label>Pricing Plan Name *</label>
              <input
                name="pricingPlanName"
                value={formData.pricingPlanName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Customer / Account ID *</label>
              <input
                name="customerAccountId"
                value={formData.customerAccountId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Pricing Model *</label>
              <select
                name="pricingModel"
                value={formData.pricingModel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Pricing Model</option>
                <option>fixed_flat</option>
                <option>perunit_pricing</option>
                <option>tiered_rate</option>
                <option>volume_based</option>
                <option>discount_percentage</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product Line *</label>
              <input
                name="productLine"
                value={formData.productLine}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Business Model *</label>
              <select
                name="businessModel"
                value={formData.businessModel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Business Model</option>
                <option>Wholesale</option>
                <option>Retail</option>
              </select>
            </div>

            <div className="form-group">
              <label>Billing Charges Category *</label>
              <input
                name="billingChargesCategory"
                value={formData.billingChargesCategory}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Billing Term *</label>
              <input
                name="billingTerm"
                value={formData.billingTerm}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Asset Level *</label>
              <select
                name="assetLevel"
                value={formData.assetLevel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Asset Level</option>
                <option>Per Aircraft</option>
                <option>Per Fleet</option>
              </select>
            </div>


            <div className="form-group">
              <label>Pricing Currency *</label>
              <select
                name="pricingCurrency"
                value={formData.pricingCurrency}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Currency</option>
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
              </select>
            </div>

            <div className="form-group">
              <label>Plan Start Date *</label>
              <input
                type="date"
                name="planStartDate"
                value={formData.planStartDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Plan End Date *</label>
              <input
                type="date"
                name="planEndDate"
                value={formData.planEndDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="create-btn"
            disabled={!isDirty}
            style={{ opacity: isDirty ? 1 : 0.5 }}
          >
            Update Pricing Plan
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdatePricing;
