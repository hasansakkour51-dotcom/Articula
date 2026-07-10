import React from "react";
import "../css/dashboard.css"
const StatsCard = ({ title, value, icon }) => {
  return (
    <div className="statsCard">
      <div className="statsCardIcon">{icon}</div>
      <h3 className="statsCardTitle">{title}</h3>
      <p className="statsCardValue">{value}</p>
    </div>
  );
};

export default StatsCard;
