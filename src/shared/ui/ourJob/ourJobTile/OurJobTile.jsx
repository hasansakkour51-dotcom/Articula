import React from "react";
import "./OurJobTile.css";
import image from "../../../../assets/images/Course(1).png";
import { FaBrain, FaClock, FaPuzzlePiece, FaMapPin } from "react-icons/fa";
const OurJobTile = ({ name }) => {
  return (
    <div className="jobLayout">
     
   
      <div className="jobImageWrapper">
      
        <img
          src={image}
          alt="System Analysis visual"
          className="jobImage"
        />
        <div className="badge">FEATURED</div>
      </div>
      <div className="jobInfo">
        <h2 className="title">{name}</h2> <p className="salary">$300 / Month</p>
        <ul className="details">
          
          <li className="d-flex align-items-center gap-2">
            
            <FaBrain size={22} color="rgb(178 122 132)" /> 
            <span>2 Years of Experience</span>
          </li>
          <li className="d-flex align-items-center gap-2">
            
            <FaClock size={20} color="#000" /> <span>Full Time</span>
          </li>
          <li className="d-flex align-items-center gap-2">
            
            <FaPuzzlePiece size={20} color="#23BD33" /> <span>Part Time</span>
          </li>{" "}
          <li className="d-flex align-items-center gap-2">
            {" "}
            <FaMapPin size={20} color="#E34444" /> <span>Sinor</span>{" "}
          </li>{" "}
        </ul>{" "}
      </div>{" "}
    </div>
  );
};
export default OurJobTile;
