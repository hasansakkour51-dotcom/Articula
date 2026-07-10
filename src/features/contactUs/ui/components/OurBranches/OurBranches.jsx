import React from "react";
import { Branches } from "../../../data/OurBranchesServices";
import OurBranchesTile from "./OurBranchesTile/OurBranchesTile";
import "./OurBranches.css";
import { Container, Row } from "react-bootstrap";
import { useState, useEffect } from "react";

const OurBranches = () => {
  const [branches, setBranches] = useState([]);
  useEffect(() => {
    setBranches(Branches);
  }, []);
  return (
    <section>
      <Container>
        <Row>
          <div className="headingBranches d-flex justify-content-between align-items-center mt-5">
            <p className="d-flex align-items-center gap-2">
              <a href="">Browse All</a> We have more Branches to check out.
            </p>
            <h4>Browse Our Branches</h4>
          </div>
          <div className="OurBranches">
            {branches.map((branch, index) => (
              <OurBranchesTile
                key={index}
                headCard={branch.headCard}
                footCard={branch.footCard}
                img={branch.img}
              />
            ))}
          </div>
        </Row>
      </Container>
    </section>
  );
};

export default OurBranches;
