import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import Header from "../../../../shared/ui/Header/Header";
import Footer from "../../../../shared/ui/Footer/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { login } from "../data/loginServices";
import highAnglePlantImg from "../../../../assets/images/highAnglePlant.png";
import businessManImg from "../../../../assets/images/businessMan.png";
import digitalTabletImg from "../../../../assets/images/digitalTablet.png";
import { FaUser, FaLock } from "react-icons/fa";
import "./Login.css";
import HeaderAuth from "../../headerAuth/HeaderAuth";
const LoginPage = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const result = await login(userName, password);
    setLoading(false);
    if (result.success) {
      setSuccessMessage("Login successful!");
      setTimeout(() => {
        localStorage.setItem("name", result.data.current_user.name);
        localStorage.setItem("password", password);
        localStorage.setItem("token", result.data.csrf_token);
        localStorage.setItem("logoutToken", result.data.logout_token);
        localStorage.setItem("uid", result.data.current_user.uid);
        window.location.href = "/";
      }, 2000);
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <>
      <HeaderAuth
        text="Don't have an account ?"
        linkText="Sign Up"
        linkTo="/registerPage"
      />
      <div className="loginRight">
        <Container className="mt-4">
          <Row className="justify-content-between align-items-center">
            <Col lg={6}>
              <div className="bannerRight d-flex  position-relative">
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
            <Col lg={5} className="login enhancedLogin">
              <h3 className="mb-4 loginTitle">Sign in to your account</h3>

              {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
              {successMessage && (
                <Alert variant="success">{successMessage}</Alert>
              )}

              <Form onSubmit={handleSubmit} className="loginForm">
                {/* Username */}
                <Form.Group className="mb-3 position-relative">
                  <Form.Label>Username</Form.Label>
                  <FaUser className="inputIcon" />
                  <Form.Control
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Username or email address..."
                    required
                    className="inputWithIcon"
                  />
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-4 position-relative">
                  <Form.Label>Password</Form.Label>
                  <FaLock className="inputIcon" />
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="inputWithIcon"
                  />
                </Form.Group>

                <Button type="submit" className="loginBtn" disabled={loading}>
                  {loading ? "Loading..." : "Login"}
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default LoginPage;
