import { Outlet } from "react-router-dom";
import { useState } from "react";
import "../styles/AppLayout.css";

function AppLayout() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className={`product-spec-page ${aiOpen ? "ai-open" : ""}`}>

      <div className="product-spec-content">

        <div className="product-spec-main">
          <Outlet />
        </div>

        {aiOpen && (
          <div className="ai-panel">
            <div className="ai-panel-header">AI Assistant</div>
            <div className="ai-panel-body">
              AI Assistant (Coming Soon)
            </div>
          </div>
        )}
      </div>

      <button
        className="ai-toggle-btn"
        onClick={() => setAiOpen(!aiOpen)}
      >
        🤖 AI Bot
      </button>

    </div>
  );
}

export default AppLayout;