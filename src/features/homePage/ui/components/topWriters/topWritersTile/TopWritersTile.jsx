import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { TiStar } from "react-icons/ti";
import "./TopWritersTile.css";
import emoji from "../../../../../../assets/images/emojiFeather.png";
const TopWritersTile = ({ name, bgColor, img, rating, description }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="TopWritersTile d-flex flex-column gap-2 align-items-center">
      <div className="imgWriter">
        <img src={`https://tamkeen-dev.com${img}`} alt={name} />
      </div>
      <div className="nameWriter d-flex justify-content-center align-items-center">
        <a
          href=""
          className="d-flex align-items-center gap-1"
          style={{ backgroundColor: bgColor }}
        >
          <img src={emoji} alt="" /> {name}
        </a>
      </div>
      <p
        className={expanded ? "expanded" : "description"}
        onClick={() => setExpanded(true)}
      >
        {description}
      </p>
      <div className="rating d-flex justify-content-between w-100 align-items-center">
        <a href="" className="d-flex align-items-center">
          <TiStar style={{ fontSize: "1.5rem" , color: "#FD8E1F"}} />
          {rating}
        </a>
        <p>13 Articles</p>
        <span className="toggle" onClick={() => setExpanded(!expanded)}>
          {expanded ? "hidden" : "show more"}
        </span>
      </div>
    </div>
  );
};

export default TopWritersTile;
