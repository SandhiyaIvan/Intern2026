import { useState } from "react";
import "../../styles/CreateProduct.css";
import { usePricingPlans } from "./usePricingPlans";

function CreateProduct() {
  const [submitted, setSubmitted] = useState(false);
  const { pricingPlans, hasPricingPlans } = usePricingPlans();

  const [formData, setFormData] = useState({
    productPortfolio: "",
    businessUnit: "",
    businessModel: "",
    productLineName: "",
    productLineCategory: "",
    productLineCode: "",
    productLineDescription: "",
    currency: "",
    assetLevel: "",
    effectiveStartDate: "",
    effectiveEndDate: "",
    pricingPlan: "",

    // Product characteristics
    isUsageBased: false,
    isVolumeBased: false,
    isTiered: false,
    discountApplicable: false,
    refundAllowed: false,
    isProrated: false,
    isInterpolation: false,
    isAutoRenewal: false
  });

  // Generic input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Checkbox handler
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked
    }));
  };

  // Generate random employee ID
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

    try {
      const response = await fetch(
        "http://localhost:8080/api/products/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      const data = await response.json();
      alert(`✅ Product created successfully. Product ID: ${data.productId}`);
    } catch (error) {
      console.error(error);
      alert("❌ Error creating product");
    }
  };

  return (
    <div className="create-product-page">
      <h3 className="page-title">Commercial Aviation Product Setup</h3>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={submitted ? "form-submitted" : ""}
      >
        <div className="form-card">
          <div className="form-grid">

            <div className="form-group">
              <label>Product Portfolio <span className="required">*</span></label>
              <select
                name="productPortfolio"
                value={formData.productPortfolio}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Product Portfolio</option>
                <option>InFlight Connectivity</option>
                <option>IFC - GEO</option>
                <option>IFC - LEO</option>
                <option>IFC - GX</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Unit <span className="required">*</span></label>
              <select
                name="businessUnit"
                value={formData.businessUnit}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Business Unit</option>
                <option>Commercial Aviation</option>
                <option>Maritime</option>
                <option>Enterprise</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Model <span className="required">*</span></label>
              <select
                name="businessModel"
                value={formData.businessModel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Business Model</option>
                <option>Wholesale</option>
                <option>Retail</option>
                <option>Advertisement</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product Line Name <span className="required">*</span></label>
              <input
                type="text"
                name="productLineName"
                value={formData.productLineName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Product Line Category <span className="required">*</span></label>
              <select
                name="productLineCategory"
                value={formData.productLineCategory}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Category</option>
                <option>IFC Revenue</option>
                <option>SLA Remedies</option>
                <option>Add-ons</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product Line Code <span className="required">*</span></label>
              <input
                type="text"
                name="productLineCode"
                value={formData.productLineCode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Product Line Description <span className="required">*</span></label>
              <textarea
                rows="3"
                name="productLineDescription"
                value={formData.productLineDescription}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Product Line Currency <span className="required">*</span></label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Currency</option>
                <option>USD</option>
              </select>
            </div>

            <div className="form-group">
              <label>Asset Level <span className="required">*</span></label>
              <select
                name="assetLevel"
                value={formData.assetLevel}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Asset Level</option>
                <option>Per Aircraft</option>
                <option>Per Fleet</option>
                <option>Per Flight</option>
              </select>
            </div>

            {hasPricingPlans && (
              <div className="form-group">
                <label>
                  Select Pricing Plan <span className="required">*</span>
                </label>

                <select
                  name="pricingPlan"                   
                  value={formData.pricingPlan}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a Pricing Plan</option>

                  {pricingPlans.map(plan => (
                    <option key={plan.pricingPlanId} value={plan.pricingPlanName}>
                      {plan.pricingPlanName}
                    </option>
                  ))}
                </select>
              </div>
            )}


            <div className="form-group">
              <label>Effective Start Date <span className="required">*</span></label>
              <input
                type="date"
                name="effectiveStartDate"
                value={formData.effectiveStartDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Effective End Date <span className="required">*</span></label>
              <input
                type="date"
                name="effectiveEndDate"
                value={formData.effectiveEndDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>
        </div>

        {/* Product Characteristics */}
        <div className="form-card">
          <h4>Product Characteristics / Attributes</h4>

          <div className="checkbox-grid">
            <label><input type="checkbox" name="isUsageBased" checked={formData.isUsageBased} onChange={handleCheckboxChange} /> Is Usage</label>
            <label><input type="checkbox" name="isVolumeBased" checked={formData.isVolumeBased} onChange={handleCheckboxChange} /> Is Volume Based</label>
            <label><input type="checkbox" name="isTiered" checked={formData.isTiered} onChange={handleCheckboxChange} /> Is Tiered</label>
            <label><input type="checkbox" name="discountApplicable" checked={formData.discountApplicable} onChange={handleCheckboxChange} /> Discount Applicable</label>
            <label><input type="checkbox" name="refundAllowed" checked={formData.refundAllowed} onChange={handleCheckboxChange} /> Refund Allowed</label>
            <label><input type="checkbox" name="isProrated" checked={formData.isProrated} onChange={handleCheckboxChange} /> Is Prorated</label>
            <label><input type="checkbox" name="isInterpolation" checked={formData.isInterpolation} onChange={handleCheckboxChange} /> Is Interpolation</label>
            <label><input type="checkbox" name="isAutoRenewal" checked={formData.isAutoRenewal} onChange={handleCheckboxChange} /> Is Auto Renewal</label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="create-btn">
            Create Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateProduct;