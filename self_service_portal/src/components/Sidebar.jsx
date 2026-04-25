import { Link, useLocation } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <h4>Product Setup</h4>

      <ul className="tab-list">
        <li className={location.pathname === "/product-specification" ? "tab active" : "tab"}>
          <Link to="/product-specification">Product Specification</Link>
        </li>

        <li className={location.pathname === "/product-pricing-plans" ? "tab active" : "tab"}>
          <Link to="/product-pricing-plans">Product Pricing Plans</Link>
        </li>

        <li
          className={
            location.pathname === "/pricing-plan-business-rules"
              ? "tab active"
              : "tab"
          }
        >
          <Link to="/pricing-plan-business-rules">
            Pricing Plan – Business Rules
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;