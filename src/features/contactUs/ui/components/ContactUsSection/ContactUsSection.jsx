import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import { useState } from "react";
import img from "../../../../../assets/images/Component.png";
import './ContactUsSection.css'
const ContactUsSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };
  return (
    <section className="ContactUsSection my-5">
      <Container>
        <Row>
          <Col lg={5}>
            <form className="contactUs d-flex flex-column gap-3" onSubmit={handleSubmit}>
              <h3>Contact US </h3>
              <p>Enim tempor eget pharetra facilisis sed maecenas adipiscing. Eu leo molestie vel, ornare non id blandit netus.</p>
              <div className="name d-flex align-items-center gap-3">
                <input type="text" placeholder="First Name" />
                <input type="text" placeholder="Last Name" />
              </div>

              <input type="email" placeholder="Email" />
              <input type="text" placeholder="Subject" />
              <textarea name="message" id="" placeholder="Messege"></textarea>
              <button type="submit">SEND</button>
            </form>
          </Col>
          <Col lg={7}>
            <img src={img} alt="" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactUsSection;
