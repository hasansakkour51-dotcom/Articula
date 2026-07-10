import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import Header from "../../../../shared/ui/Header/Header";
import Footer from "../../../../shared/ui/Footer/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { register, uploadUserImage } from "../data/registerServices";
import { parseRegisterErrorMessage } from "./parsRegisterErrorMessage";
import highAnglePlantImg from "../../../../assets/images/highAnglePlant.png";
import businessManImg from "../../../../assets/images/businessMan.png";
import digitalTabletImg from "../../../../assets/images/digitalTablet.png";
import HeaderAuth from "../../headerAuth/HeaderAuth";
import "./RegisterPage.css";

const RegisterPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [image, showImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      if (password !== confirmPassword) {
        setErrorMessage("Passwords do not match!");
        setLoading(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const result = await register(
        firstName,
        lastName,
        userName,
        email,
        password,
        phone
      );
      if (result) {
        setSuccessMessage("Register successfully!");
        setLoading(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.location.href = "/loginPage";
      }
    } catch (err) {
      console.error("Register error:", err);
      setErrorMessage("Something went wrong, please try again.");
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <HeaderAuth
        text="Already have an account ?"
        linkText="Sign In"
        linkTo="/loginPage"
      />
      <div className="loginRight">
        <Container className="mt-4">
          <Row className="justify-content-between align-items-center">
            <Col lg={6}>
              <div className="bannerRight d-flex position-relative">
                <div>
                  <img src={highAnglePlantImg} alt="plant" />
                </div>
                <div>
                  <img src={businessManImg} alt="business man" />
                </div>
                <div>
                  <img src={digitalTabletImg} alt="tablet" />
                </div>
              </div>
            </Col>

            <Col lg={5} className="login">
              <h3 className="mb-4">Register</h3>

              {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
              {successMessage && (
                <Alert variant="success">{successMessage}</Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>First Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    placeholder="First name..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    placeholder="Last name"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    placeholder="Username..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Email address"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Create password"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Confirm password"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="ex: 963 000 0000"
                  />
                </Form.Group>

                {image && (
                  <div>
                    <img
                      src={`https://tamkeen-dev.com${image}`}
                      alt="Preview"
                      style={{ maxWidth: "300px" }}
                    />
                  </div>
                )}
                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? "Registering..." : "Register"}
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default RegisterPage;
