import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { joinUs } from "../../../data/joinUsServices";
import joinImg from "../../../../../assets/images/Join.png";
import "./JoinUs.css";
import JoinUsTile from "./joinUsTile/joinUsTile";
import { useState, useEffect } from "react";

const JoinUs = () => {
  const [join, setJoin] = useState([]);
  useEffect(() => {
    setJoin(joinUs);
  }, []);
  return (
    
    <section className="joinUs mb-5">
      <Container>
        <Row className="align-items-center">
          <Col lg={7}>
            <div className="joinUsContent">
              <h2>Why you will join our team</h2>
              <p>
                Quisque leo leo, suscipit sed arcu sit amet, iaculis feugiat
                felis. Vestibulum non consectetur tortor. Morbi at orci
                vehicula, vehicula mi ut, vestibulum odio.
              </p>
              <div className="joinUsTilesParent">
                {join.map((item, index) => {
                  return (
                    <JoinUsTile
                      key={index}
                      img={item.img}
                      heading={item.heading}
                      description={item.description}
                    />
                  );
                })}
              </div>
            </div>
          </Col>
          <Col lg={5}>
            <div
              className="joinImg d-flex align-items-center justify-content-center"
              style={{
                backgroundImage: `url(${joinImg})`,
                backgroundSize: "cover",
                minHeight: "50vh",
              }}
            >
              <a href="#">Join Us</a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default JoinUs;
