import { useState } from "react";
import "../../styles/CreateProduct.css";   // reuse existing form styles
import { useEffect } from "react";

const PRICING_RULES = [
  {
    id: "AVG_USERS",
    name: "Business Rule – Calculate Average End Users",
    applicableWhen: {
      pricingModel: ["volume_based", "perunit_pricing"],
      businessModel: ["Average End User Sessions"]
    },
    autoSelect: true
  },
  {
    id: "IFC_BASE_FEE",
    name: "Lookup – IFC Services Fee",
    applicableWhen: {
      billingChargesCategory: ["Recurring Usage Based", "Recurring Fixed Fee"]
    },
    autoSelect: true
  },
  {
    id: "DISTANCE_FEE",
    name: "Distance Fee – Linear Interpolation",
    applicableWhen: {
      assetLevel: ["Per Aircraft", "Per Flight"]
    },
    autoSelect: false
  },
  {
    id: "TIER_DISCOUNT",
    name: "Lookup – Tier Discount Percentage",
    applicableWhen: {
      pricingModel: ["volume_based", "tiered_rate"]
    },
    autoSelect: false
  },
  {
    id: "DISCOUNT_CALC",
    name: "Discount Calculation",
    applicableWhen: {
      pricingModel: ["volume_based", "tiered_rate"]
    },
    autoSelect: false
  }
];

function evaluateApplicableRules(formData) {
  return PRICING_RULES.filter(rule =>
    Object.entries(rule.applicableWhen).every(([key, values]) =>
      values.includes(formData[key])
    )
  );
}

function CreatePricing() {
  const [submitted, setSubmitted] = useState(false);

  const [applicableRules, setApplicableRules] = useState([]);
  const [selectedRules, setSelectedRules] = useState([]);


  const [formData, setFormData] = useState({
    pricingPlanName: "",
    customerAccountId: "",
    productLine: "",
    assetLevel: "",
    billingChargesCategory: "",
    billingTerm: "",
    businessModel: "",
    pricingCurrency: "",
    planStartDate: "",
    planEndDate: "",
    pricingModel: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Generate random employee ID (same pattern as CreateProduct)
  const generateEmployeeId = () => {
    return `EMP${Math.floor(100 + Math.random() * 900)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }

    const payload = {
      ...formData,
      employeeId: generateEmployeeId()
    };

    console.log("📦 Pricing Plan Payload:", payload);

    try {
      const response = await fetch(
        "http://localhost:8080/api/pricing-plans/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create pricing plan");
      }

      const data = await response.json();
      alert(`✅ Pricing Plan created successfully. Pricing Plan ID: ${data.pricingPlanId}`);
    } catch (error) {
      console.error(error);
      alert("❌ Error creating pricing plan");
    }
  };


  useEffect(() => {
    if (!formData.pricingModel) return;

    const applicable = evaluateApplicableRules(formData);
    setApplicableRules(applicable);

    const autoSelected = applicable.filter(r => r.autoSelect);
    setSelectedRules(autoSelected);
  }, [
    formData.pricingModel,
    formData.billingChargesCategory,
    formData.businessModel,
    formData.assetLevel
  ]);



  return (
    <div className="create-product-page">
      <h3 className="page-title">Product Pricing Plans</h3>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Manage pricing plans for products here.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={submitted ? "form-submitted" : ""}
      >
        {/* ===== Pricing Plan Details ===== */}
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
              <label>Product Line *</label>
              <select
                name="productLine"
                value={formData.productLine}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Product Line</option>
                <option>IFC Average End User Sessions</option>
                <option>IFC Recurring Connectivity</option>
                <option>IFC Usage Based Connectivity</option>
                <option>IFC Tiered Usage</option>
                <option>IFC Add-on Services</option>
                <option>SLA Remedies – Service Credits</option>
              </select>
            </div>

            <div className="form-group">
              <label>Asset / Object Level *</label>
              <select
                name="assetLevel"
                value={formData.assetLevel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Asset / Object Level</option>
                <option>Per Aircraft</option>
                <option>Per Fleet</option>
                <option>Per Flight</option>
                <option>Per Seat</option>
                <option>Per Passenger</option>
              </select>
            </div>

            <div className="form-group">
              <label>Billing Charges Category *</label>
              <select
                name="billingChargesCategory"
                value={formData.billingChargesCategory}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Billing Charges Category</option>
                <option>Recurring Usage Based</option>
                <option>Recurring Fixed Fee</option>
                <option>One-Time Charge</option>
                <option>Event Based Charge</option>
                <option>Penalty / Credit</option>

              </select>
            </div>

            <div className="form-group">
              <label>Billing Term *</label>
              <select
                name="billingTerm"
                value={formData.billingTerm}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Billing Term</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half-Yearly</option>
                <option>Yearly</option>
                <option>Adhoc / Event Based</option>

              </select>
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
                <option>Average End User Sessions</option>
                <option>Per Usage</option>
                <option>Per Aircraft Flat Fee</option>
                <option>Per Passenger</option>
                <option>Tiered Pricing</option>
                <option>Revenue Share</option>
              </select>
            </div>

            <div className="form-group">
              <label>Pricing Plan Currency *</label>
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
                <option>INR</option>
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

            <div className="form-group full-width">
              <label>Pricig Model*</label>
              <select
                name="pricingModel"
                value={formData.pricingModel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Pricing Model</option>

                <option>fixed_flat</option>
                <option>fixed_percentage</option>
                <option>flat_absolute</option>
                <option>flat_rate</option>
                <option>perunit_pricing</option>
                <option>perunit_pricing_dimensions</option>
                <option>perBlock_pricing</option>
                <option>perBlock_pricing_dimensions</option>
                <option>volume_based</option>
                <option>composite_pricing_flat_fee_plus_per_unit</option>
                <option>personalised_pricing</option>
                <option>ramp_pricing</option>
                <option>percentage_based_revenue_sharing</option>
                <option>threshold_based</option>
                <option>tiered_absolute</option>
                <option>tiered_absolute_per_unit</option>
                <option>tiered_rate</option>
                <option>tiered_rate_dimensions</option>
                <option>tiered_absolute_multiple_sets</option>
                <option>tiered_rate_multiple_sets</option>
                <option>discount_fixed_amount</option>
                <option>discount_percentage</option>
                <option>multi_step_sequential_logic_pricing</option>

              </select>
            </div>

          </div>
        </div>

        {/* ===== Placeholder for Rule Mapping ===== */}
        <div className="form-card">
          <h4>Applicable Pricing Rules & Charges</h4>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 80px 1fr",
              gap: "16px"
            }}
          >
            {/* LEFT: Applicable Rules */}
            <div>
              <strong>Available Pricing Rules</strong>
              <div className="readonly-list">
                {applicableRules.length === 0 && (
                  <p style={{ color: "#9ca3af" }}>
                    No applicable rules for selected configuration
                  </p>
                )}

                {applicableRules.map(rule => (
                  <p key={rule.id}>{rule.name}</p>
                ))}
              </div>
            </div>

            {/* MIDDLE: Arrow buttons (can wire later) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "10px"
              }}
            >
              <button type="button" disabled>➤</button>
              <button type="button" disabled>◀</button>
            </div>

            {/* RIGHT: Selected Rules */}
            <div>
              <strong>Selected Pricing Rules</strong>
              <div className="readonly-list">
                {selectedRules.length === 0 && (
                  <p style={{ color: "#9ca3af" }}>
                    No rules selected
                  </p>
                )}

                {selectedRules.map(rule => (
                  <p key={rule.id}>{rule.name}</p>
                ))}
              </div>
            </div>
          </div>
        </div>


        <div className="form-actions">
          <button type="submit" className="create-btn">
            Save Pricing Plan
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePricing;