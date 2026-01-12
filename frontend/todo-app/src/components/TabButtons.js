import React from "react";

function TabButtons({ activeTab, setActiveTab, plan }) {
  return (
    <div className="tabs">
      <button 
        className={`tab-button ${activeTab === "goals" ? "active" : ""}`}
        onClick={() => setActiveTab("goals")}
      >
        Goals ({plan.goals?.length || 0})
      </button>
      <button 
        className={`tab-button ${activeTab === "pending" ? "active" : ""}`}
        onClick={() => setActiveTab("pending")}
      >
        Pending ({plan.pending?.length || 0})
      </button>
      <button 
        className={`tab-button ${activeTab === "achievements" ? "active" : ""}`}
        onClick={() => setActiveTab("achievements")}
      >
        Achievements ({plan.achievements?.length || 0})
      </button>
    </div>
  );
}

export default TabButtons;
