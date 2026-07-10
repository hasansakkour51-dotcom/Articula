import React from "react";
import AboutDetails1 from "../../../../../assets/images/AboutDetails1.png";
import AboutDetails2 from "../../../../../assets/images/AboutDetails2.png";
import AboutDetails3 from "../../../../../assets/images/AboutDetails3.png";
import AboutDetails4 from "../../../../../assets/images/AboutDetails4.png";
import { FiShield, FiTrendingUp, FiUsers } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import "./AboutUsDetails.css";
const images = [AboutDetails1, AboutDetails2, AboutDetails3, AboutDetails4];
const AboutUsDetails = () => {
  return (
    <section className="AboutUsDetails">
      <Container>
        <Row className="align-items-center justify-content-between">
          <Col lg={6}>
            <div className="AboutUsDetailsImages">
              {images.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`image-${index}`}
                  className="imageItem"
                />
              ))}
            </div>
          </Col>
          <Col lg={5}>
            <div className="AboutUsDetailsContent d-flex flex-column gap-3">
              <h3>We’ve been here almost 15 years</h3>
              <p>
                Fusce lobortis leo augue, sit amet tristique nisi commodo in.
                Aliquam ac libero quis tellus venenatis imperdiet. Sed sed nunc
                libero. Curabitur in urna ligula. torquent per conubia nostra.
              </p>

              <div className="AboutUsDetailsContent d-flex flex-column flex-md-row align-items-center justify-content-between gap-4">
                <a
                  href="#"
                  className="aboutItem d-flex flex-column align-items-center align-items-md-start text-center text-md-start"
                >
                  <div className="d-flex align-items-center gap-2">
                    <FiShield className="aboutIcon" />
                    <span className="aboutNumber">57</span>
                  </div>
                  <span className="aboutLabel">Trusted Companies</span>
                </a>

                <a
                  href="#"
                  className="aboutItem d-flex flex-column align-items-center align-items-md-start text-center text-md-start"
                >
                  <div className="d-flex align-items-center gap-2">
                    <FiTrendingUp className="aboutIcon" />
                    <span className="aboutNumber">99.9%</span>
                  </div>
                  <span className="aboutLabel">Success Rate</span>
                </a>

                <a
                  href="#"
                  className="aboutItem d-flex flex-column align-items-center align-items-md-start text-center text-md-start"
                >
                  <div className="d-flex align-items-center gap-2">
                    <FiUsers className="aboutIcon" />
                    <span className="aboutNumber">26k</span>
                  </div>
                  <span className="aboutLabel">Certified Instructor</span>
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUsDetails;
