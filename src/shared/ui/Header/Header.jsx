import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Col, Container, Row } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import logo from "../../../assets/images/logo.png";
import { MdLanguage } from "react-icons/md";
import Select from "react-select";
import "./Header.css";

const Header = ({ profileImage }) => {
  const [open, setOpen] = useState(false);
  const [userName, setUserName] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userImage, setUserImage] = useState(null);
  const navigate = useNavigate();
  const options = [
    { value: "/dashboard", label: "Dashboard" },
    { value: "/currentProfile", label: "Profile" },
  ];
  useEffect(() => {
    const cachedName = localStorage.getItem("name");
    const cachedToken = localStorage.getItem("token");
    const cachedImage = localStorage.getItem("userImageUrl");
  
    if (cachedName && cachedToken) {
      setUserName(cachedName);
      if (cachedImage) {
        setUserImage(cachedImage);
      }
    }
  }, []);
  

  const handleLogout = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("token");
    localStorage.removeItem("logoutToken");
    localStorage.removeItem("userImageUrl"); // ← مهم

    setUserName(null);
    setUserImage(null);

    window.location.href = "/loginPage";
  };

  const handleSelectChange = (option) => {
    setSelectedOption(option);
    if (option && option.value) {
      navigate(option.value);
    }
  };
  return (
    <header >
      <Container>
        <nav className="">
          <Row className="align-items-center">
            <Col lg={2} md={10} sm={10}>
              <a href="/">
                <img src={logo} alt="logo" />
              </a>
            </Col>
            <Col lg={5} md={2} sm={2}>
              <ul className="navList d-none d-lg-flex">
                <li>
                  <NavLink to="/" end>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/AboutUs">AboutUs</NavLink>
                </li>
                <li>
                  <NavLink to="/Jobs">Jobs</NavLink>
                </li>
                <li>
                  <NavLink to="/AllArticles">Articles</NavLink>
                </li>
                <li>
                  <NavLink to="/faq">Faq</NavLink>
                </li>
                <li>
                  <NavLink to="/ContactUs">Contact</NavLink>
                </li>
              </ul>
              <button
                className="menuBtn d-lg-none btn"
                onClick={() => setOpen(!open)}
              >
                ☰
              </button>
            </Col>
            <Col lg={5}>
              <div className="d-none d-lg-flex gap-3 align-items-center justify-content-end">
                <div className="d-flex align-items-center me-3">
                  <Form.Select aria-label="اختر اللغة">
                    <option value="ar">العربية </option>
                    <option value="en">English</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </Form.Select>
                  <MdLanguage size={24} color="#FFFFFF" className="iconLang" />
                </div>
                {userName && userImage && (
                  <div>
                    <Link to="/currentProfile">
                      <img
                        src={userImage}
                        alt="Preview"
                        className="rounded-circle"
                      />
                    </Link>
                  </div>
                )}

                {userName ? (
                  <div className="d-flex align-items-center justify-content-center gap-2">
                    <span className="nameProfile">
                      Hi, {localStorage.getItem("name")}
                    </span>

                    <Select
                      value={selectedOption}
                      onChange={handleSelectChange}
                      options={options}
                      placeholder="Go To"
                      className="choosePage me-2"
                      styles={{
                        control: (base) => ({
                          ...base,
                          minHeight: "32px",
                          font: "500 13px/140% 'Roboto', sans-serif ",
                          borderRadius: "6px",
                          borderColor: "#6a4bc3",
                          boxShadow: "none",
                          "&:hover": { borderColor: "#4c3387" },
                          color: "#FFFFFF",
                          backgroundColor: "#6a4bc3",
                        }),
                        option: (base, state) => ({
                          ...base,
                          backgroundColor: state.isSelected
                            ? "#6a4bc3"
                            : state.isFocused
                            ? "#6a4bc3"
                            : "#fff",
                          color: state.isSelected
                            ? "#fff"
                            : state.isFocused
                            ? "#fff"
                            : "#1d2026",
                          font: "500 13px/140% 'Roboto', sans-serif ",
                          padding: "6px 15px",
                          cursor: "pointer",
                        }),
                        placeholder: (base) => ({
                          ...base,
                          color: "#FFFFFF",
                          font: "500 13px/140% 'Roboto', sans-serif ",
                        }),
                        dropdownIndicator: (base) => ({
                          ...base,
                          color: "#fff",
                          padding: "4px",
                        }),
                        indicatorSeparator: (base) => ({
                          ...base,
                          backgroundColor: "transparent",
                        }),
                        menu: (base) => ({
                          ...base,
                          opacity: 0,
                          transform: "translateY(-5px)",
                          animation: "fadeInMenu 0.30s ease forwards",
                        }),

                        menuList: (base) => ({
                          ...base,
                          paddingTop: 0,
                          paddingBottom: 0,
                        }),
                      }}
                    />

                    <Link className="signUp" onClick={handleLogout}>
                      {loading ? "Loading .." : "Log Out"}
                    </Link>
                  </div>
                ) : (
                  <div className="d-flex align-items-center justify-content-center gap-2">
                    <Link to="/loginPage" className="signUp">
                      Sign In
                    </Link>
                    <Link to="/registerPage" className="creatAccount">
                      Create Account
                    </Link>
                  </div>
                )}
              </div>
            </Col>

            {open && (
              <Col lg={12}>
                <div className="mobileMenuWrapper d-lg-none">
                  <ul className="mobileMenu">
                    <li>
                      <NavLink to="/" end>
                        Home
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/AboutUs">About Us</NavLink>
                    </li>
                    <li>
                      <NavLink to="/Jobs">Jobs</NavLink>
                    </li>
                    <li>
                      <NavLink to="/AllArticles">Articles</NavLink>
                    </li>
                    <li>
                      <NavLink to="/faq">FAQ</NavLink>
                    </li>
                    <li>
                      <NavLink to="/ContactUs">Contact</NavLink>
                    </li>
                    {localStorage.getItem("token") && (
                      <>
                        <li>
                          <NavLink to="/dashboard">Dashboard</NavLink>
                        </li>
                        <li>
                          <NavLink to="/currentProfile">My Profile</NavLink>
                        </li>
                      </>
                    )}
                    <div className="mobileMenuHeader">
                      {userName ? (
                        <span className="userGreeting">Hi, {userName}</span>
                      ) : (
                        <>
                          <Link to="/loginPage" className="menuBtn signInBtn">
                            Sign In
                          </Link>
                          <Link
                            to="/registerPage"
                            className="menuBtn createBtn"
                          >
                            Create Account
                          </Link>
                        </>
                      )}
                    </div>
                  </ul>
                </div>
              </Col>
            )}
          </Row>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
