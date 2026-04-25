import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";


import ProductSpecification from "./pages/Product/ProductSpecification";
import CreateProduct from "./pages/Product/CreateProduct";
import ProductPricingPlans from "./pages/Product_Pricing/ProductPricingPlans";
import PricingPlanBusinessRules from "./pages/Product_business_rules/PricingPlanBusinessRules";
import UpdateProductHome from "./pages/Product/UpdateProductHome";
import UpdateProduct from "./pages/Product/UpdateProduct";
import DeleteProductHome from "./pages/Product/DeleteProductHome";
import DeleteProduct from "./pages/Product/DeleteProduct";
// Pricing Plans - CRUD
import CreatePricing from "./pages/Product_Pricing/CreatePricing";
import UpdatePricingHome from "./pages/Product_Pricing/UpdatePricingHome";
import UpdatePricing from "./pages/Product_Pricing/UpdatePricing";
import DeletePricingHome from "./pages/Product_Pricing/DeletePricingHome";
import DeletePricing from "./pages/Product_Pricing/DeletePricing";


import AppLayout from "./components/AppLayout";
import Home from "./pages/Home";
import "./App.css";


function App() {
  return (
    <div className="app-container">
      <Header />

      <div className="body-container">
        <Sidebar />

        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />

            <Route
              path="/product-specification"
              element={<ProductSpecification />}
            />

            <Route
              path="/product-specification/create-product"
              element={<CreateProduct />}
            />

            <Route
              path="/product-pricing-plans"
              element={<ProductPricingPlans />}
            />

            <Route
              path="/pricing-plan-business-rules"
              element={<PricingPlanBusinessRules />}
            />

            <Route
              path="/product-specification/update-product"
              element={<UpdateProductHome />}
            />


            <Route
              path="/product-specification/update-product/:productId"
              element={<UpdateProduct />}
            />

            <Route
              path="/product-specification/delete-product"
              element={<DeleteProductHome />}
            />

            <Route
              path="/product-specification/delete-product/:productId"
              element={<DeleteProduct />}
            />

            <Route
              path="/product-pricing-plans/create-pricing"
              element={<CreatePricing />}
            />
            
             <Route
              path="/product-pricing-plans/update-pricing"
              element={<UpdatePricingHome />}
            />
              <Route
              path="/product-pricing-plans/update-pricing/:pricingPlanId"
              element={<UpdatePricing />}
            />
              <Route
              path="/product-pricing-plans/delete-pricing"
              element={<DeletePricingHome />}
            />
              <Route
              path="/product-pricing-plans/delete-pricing/:pricingPlanId"
              element={<DeletePricing />}
             />   

          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
