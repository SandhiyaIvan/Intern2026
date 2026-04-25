// src/components/Header.jsx
import { useNavigate } from "react-router-dom";
import "../styles/Header.css";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        Viasat Product Catalogue Service Portal
      </h2>

      <div className="header-actions">
        <span onClick={() => navigate("/")}>Home</span>
        <span>Settings</span>
        <span>☰</span>
      </div>
    </header>
  );
}

export default Header;
