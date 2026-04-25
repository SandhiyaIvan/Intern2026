
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import "../styles/CreateProduct.css";
// import "./UpdateProduct.css";

// function UpdateProduct() {
//   const { productId } = useParams();

//   const [originalData, setOriginalData] = useState(null);
//   const [formData, setFormData] = useState(null);
//   const [submitted, setSubmitted] = useState(false);
//   const [isDirty, setIsDirty] = useState(false);

//   useEffect(() => {
//     fetch(`http://localhost:8080/api/products/${productId}`)
//       .then(res => res.json())
//       .then(data => {
//         const normalized = {
//           ...data,

//           // ✅ convert null → ""
//           productPortfolio: data.productPortfolio ?? "",
//           businessUnit: data.businessUnit ?? "",
//           businessModel: data.businessModel ?? "",
//           productLineCategory: data.productLineCategory ?? "",
//           currency: data.currency ?? "",
//           assetLevel: data.assetLevel ?? "",
//           effectiveEndDate: data.effectiveEndDate ?? "",

//           // ✅ booleans must be true/false, never null
//           isUsageBased: !!data.isUsageBased,
//           isVolumeBased: !!data.isVolumeBased,
//           isTiered: !!data.isTiered,
//           discountApplicable: !!data.discountApplicable,
//           refundAllowed: !!data.refundAllowed,
//           isProrated: !!data.isProrated,
//           isInterpolation: !!data.isInterpolation,
//           isAutoRenewal: !!data.isAutoRenewal
//         };

//         setOriginalData(normalized);
//         setFormData(normalized);
//       });
//   }, [productId]);

//   if (!formData) return null;

//   // ✅ CORRECT handler
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     const updated = {
//       ...formData,
//       [name]: value   // ✅ THIS LINE IS THE KEY
//     };

//     setFormData(updated);
//     setIsDirty(JSON.stringify(updated) !== JSON.stringify(originalData));
//   };

//   // ✅ CORRECT checkbox handler
//   const handleCheckboxChange = (e) => {
//     const { name, checked } = e.target;

//     const updated = {
//       ...formData,
//       [name]: checked
//     };

//     setFormData(updated);
//     setIsDirty(JSON.stringify(updated) !== JSON.stringify(originalData));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitted(true);

//     if (!e.target.checkValidity()) {
//       e.target.reportValidity();
//       return;
//     }

//     await fetch(
//       `http://localhost:8080/api/products/update/${productId}`,
//       {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...formData,
//           employeeId: "EMP999"
//         })
//       }
//     );

//     alert("✅ Product updated successfully");
//     setOriginalData(formData);
//     setIsDirty(false);
//   };

//   return (
//     <div className="create-product-page">
//       <h3 className="page-title">Update Product</h3>

//       <form
//         onSubmit={handleSubmit}
//         noValidate
//         className={submitted ? "form-submitted" : ""}
//       >
//         <div className="form-card">
//           <div className="form-grid">

//             <div className="form-group">
//               <label>Product Portfolio *</label>
//               <select name="productPortfolio" value={formData.productPortfolio} onChange={handleChange} required>
//                 <option value="" disabled>Select Product Portfolio</option>
//                 <option>InFlight Connectivity</option>
//                 <option>IFC - GEO</option>
//                 <option>IFC - LEO</option>
//                 <option>IFC - GX</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Business Unit *</label>
//               <select name="businessUnit" value={formData.businessUnit} onChange={handleChange} required>
//                 <option value="" disabled>Select Business Unit</option>
//                 <option>Commercial Aviation</option>
//                 <option>Maritime</option>
//                 <option>Enterprise</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Business Model *</label>
//               <select name="businessModel" value={formData.businessModel} onChange={handleChange} required>
//                 <option value="" disabled>Select Business Model</option>
//                 <option>Wholesale</option>
//                 <option>Retail</option>
//                 <option>Advertisement</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Product Line Name *</label>
//               <input name="productLineName" value={formData.productLineName} onChange={handleChange} required />
//             </div>

//             <div className="form-group">
//               <label>Product Line Category *</label>
//               <select name="productLineCategory" value={formData.productLineCategory} onChange={handleChange} required>
//                 <option value="" disabled>Select Category</option>
//                 <option>IFC Revenue</option>
//                 <option>SLA Remedies</option>
//                 <option>Add-ons</option>
//               </select>
//             </div>

//             {/* 🔒 Locked */}
//             <div className="form-group">
//               <label>Product Line Code *</label>
//               <input name="productLineCode" value={formData.productLineCode} disabled />
//             </div>

//             <div className="form-group full-width">
//               <label>Product Line Description *</label>
//               <textarea rows="3" name="productLineDescription" value={formData.productLineDescription} onChange={handleChange} required />
//             </div>

//             <div className="form-group">
//               <label>Product Line Currency *</label>
//               <select name="currency" value={formData.currency} onChange={handleChange} required>
//                 <option value="" disabled>Select Currency</option>
//                 <option>USD</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Asset Level *</label>
//               <select name="assetLevel" value={formData.assetLevel} onChange={handleChange} required>
//                 <option value="" disabled>Select Asset Level</option>
//                 <option>Per Aircraft</option>
//                 <option>Per Fleet</option>
//                 <option>Per Flight</option>
//               </select>
//             </div>

//             {/* 🔒 Locked */}
//             <div className="form-group">
//               <label>Effective Start Date *</label>
//               <input type="date" name="effectiveStartDate" value={formData.effectiveStartDate} disabled />
//             </div>

//             <div className="form-group">
//               <label>Effective End Date *</label>
//               <input type="date" name="effectiveEndDate" value={formData.effectiveEndDate} onChange={handleChange} required />
//             </div>

//           </div>
//         </div>

//         <div className="form-card">
//           <h4>Product Characteristics / Attributes</h4>
//           <div className="checkbox-grid">
//             {[
//               ["isUsageBased", "Is Usage"],
//               ["isVolumeBased", "Is Volume Based"],
//               ["isTiered", "Is Tiered"],
//               ["discountApplicable", "Discount Applicable"],
//               ["refundAllowed", "Refund Allowed"],
//               ["isProrated", "Is Prorated"],
//               ["isInterpolation", "Is Interpolation"],
//               ["isAutoRenewal", "Is Auto Renewal"]
//             ].map(([name, label]) => (
//               <label key={name}>
//                 <input type="checkbox" name={name} checked={formData[name]} onChange={handleCheckboxChange} />
//                 {label}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="form-actions">
//           <button type="submit" className="create-btn" disabled={!isDirty} style={{ opacity: isDirty ? 1 : 0.5 }}>
//             Update Product
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default UpdateProduct;



import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../styles/CreateProduct.css";
import "../../styles/UpdateProduct.css";
import { usePricingPlans } from "./usePricingPlans";

function UpdateProduct() {
  const { productId } = useParams();

  const [originalData, setOriginalData] = useState(null);
  const [formData, setFormData] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const { pricingPlans, hasPricingPlans } = usePricingPlans();

  //FETCH PRODUCT FROM BACKEND (READ CONTRACT)

  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        const normalized = {
          // ===== CORE PRODUCT =====
          productId: data.productId,
          productLineName: data.productLineName ?? "",
          productLineCode: data.productLineCode ?? "",
          productLineDescription: data.productLineDescription ?? "",
          effectiveStartDate: data.effectiveStartDate ?? "",
          effectiveEndDate: data.effectiveEndDate ?? "",

          // ===== BUSINESS CONTEXT =====
          productPortfolio: data.productPortfolio ?? "",
          businessUnit: data.businessUnit ?? "",
          businessModel: data.businessModel ?? "",
          productLineCategory: data.productLineCategory ?? "",

          // ===== PRICING =====
          currency: data.currency ?? "",
          assetLevel: data.assetLevel ?? "",
          pricingPlan: data.pricingPlan ?? "",

          // ===== BEHAVIOR =====
          isUsageBased: Boolean(data.isUsageBased),
          isVolumeBased: Boolean(data.isVolumeBased),
          isTiered: Boolean(data.isTiered),
          discountApplicable: Boolean(data.discountApplicable),
          refundAllowed: Boolean(data.refundAllowed),
          isProrated: Boolean(data.isProrated),
          isInterpolation: Boolean(data.isInterpolation),
          isAutoRenewal: Boolean(data.isAutoRenewal)
        };

        console.log("🟢 ORIGINAL JSON (FROM DB)", normalized);

        setOriginalData(normalized);
        setFormData(normalized);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load product");
      });
  }, [productId]);

  if (!formData) return null;

  // INPUT HANDLERS (WRITE CONTRACT)
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updated = {
      ...formData,
      [name]: value
    };

    setFormData(updated);
    setIsDirty(JSON.stringify(updated) !== JSON.stringify(originalData));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    const updated = {
      ...formData,
      [name]: checked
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
      employeeId: "EMP999"
    };

    console.log("🟡 EDITED JSON (UI STATE)", formData);
    console.log("🔵 PAYLOAD SENT TO BACKEND", payload);

    const response = await fetch(
      `http://localhost:8080/api/products/update/${productId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      alert("❌ Update failed");
      return;
    }

    alert("✅ Product updated successfully");

    setOriginalData(formData);
    setIsDirty(false);
  };

  const shouldRequirePricingPlan =
    hasPricingPlans && Boolean(originalData?.pricingPlanId);

  /* =====================================================
     RENDER (IDENTICAL TO CREATE PRODUCT)
  ===================================================== */
  return (
    <div className="create-product-page">
      <h3 className="page-title">Update Product</h3>

      <form onSubmit={handleSubmit} noValidate className={submitted ? "form-submitted" : ""}>
        <div className="form-card">
          <div className="form-grid">

            <div className="form-group">
              <label>Product Portfolio *</label>
              <select name="productPortfolio" value={formData.productPortfolio} onChange={handleChange} required>
                <option value="" disabled>Select Product Portfolio</option>
                <option>InFlight Connectivity</option>
                <option>IFC - GEO</option>
                <option>IFC - LEO</option>
                <option>IFC - GX</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Unit *</label>
              <select name="businessUnit" value={formData.businessUnit} onChange={handleChange} required>
                <option value="" disabled>Select Business Unit</option>
                <option>Commercial Aviation</option>
                <option>Maritime</option>
                <option>Enterprise</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Model *</label>
              <select name="businessModel" value={formData.businessModel} onChange={handleChange} required>
                <option value="" disabled>Select Business Model</option>
                <option>Wholesale</option>
                <option>Retail</option>
                <option>Advertisement</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product Line Name *</label>
              <input name="productLineName" value={formData.productLineName} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Product Line Category *</label>
              <select name="productLineCategory" value={formData.productLineCategory} onChange={handleChange} required>
                <option value="" disabled>Select Category</option>
                <option>IFC Revenue</option>
                <option>SLA Remedies</option>
                <option>Add-ons</option>
              </select>
            </div>

            {/* 🔒 LOCKED */}
            <div className="form-group">
              <label>Product Line Code *</label>
              <input value={formData.productLineCode} disabled />
            </div>

            <div className="form-group full-width">
              <label>Product Line Description *</label>
              <textarea rows="3" name="productLineDescription" value={formData.productLineDescription} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Product Line Currency *</label>
              <select name="currency" value={formData.currency} onChange={handleChange} required>
                <option value="" disabled>Select Currency</option>
                <option>USD</option>
              </select>
            </div>

            <div className="form-group">
              <label>Asset Level *</label>
              <select name="assetLevel" value={formData.assetLevel} onChange={handleChange} required>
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
                  required={Boolean(formData.pricingPlan)}   // optional logic
                >
                  <option value="">Select a Pricing Plan</option>

                  {pricingPlans.map(plan => (
                    <option
                      key={plan.pricingPlanId}
                      value={plan.pricingPlanName}
                    >
                      {plan.pricingPlanName}
                    </option>
                  ))}
                </select>
              </div>
            )}


            {/* 🔒 LOCKED */}
            <div className="form-group">
              <label>Effective Start Date *</label>
              <input type="date" value={formData.effectiveStartDate} disabled />
            </div>

            <div className="form-group">
              <label>Effective End Date *</label>
              <input type="date" name="effectiveEndDate" value={formData.effectiveEndDate} onChange={handleChange} required />
            </div>

          </div>
        </div>

        <div className="form-card">
          <h4>Product Characteristics / Attributes</h4>

          <div className="checkbox-grid">
            {[
              ["isUsageBased", "Is Usage"],
              ["isVolumeBased", "Is Volume Based"],
              ["isTiered", "Is Tiered"],
              ["discountApplicable", "Discount Applicable"],
              ["refundAllowed", "Refund Allowed"],
              ["isProrated", "Is Prorated"],
              ["isInterpolation", "Is Interpolation"],
              ["isAutoRenewal", "Is Auto Renewal"]
            ].map(([key, label]) => (
              <label key={key}>
                <input type="checkbox" name={key} checked={formData[key]} onChange={handleCheckboxChange} />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="create-btn" disabled={!isDirty} style={{ opacity: isDirty ? 1 : 0.5 }}>
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateProduct;