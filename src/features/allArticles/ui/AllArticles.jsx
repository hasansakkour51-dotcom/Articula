import React, { useState } from "react";
import Header from "../../../shared/ui/Header/Header";
import Footer from "../../../shared/ui/Footer/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../../../assets/images/Simplification2.png";
import "./AllArticles.css";
import AllArticlesSection from "./components/AllArticlesSections/AllArticlesSections";
import { Container, Modal } from "react-bootstrap";
import AddArticle from "../../addArticle/AddArticle";
import { Link } from "react-router-dom";

const AllArticles = () => {
  const [showBlur, setShowBlur] = useState(false);

  return (
    <>
      <div className={showBlur ? "page-blurred" : ""}>
        <Header />
        <section className="allArticlesSection py-5">
          <div className="headingArticle mt-5">
            <h4>All Articles</h4>
          </div>
          <Container>
            {localStorage.getItem("token") != null ? (
              <div className="addArticle">
                <button
                  className="btn addArticleBtn"
                  onClick={() => setShowBlur(true)}
                >
                  Add Article +
                </button>
              </div>
            ) : (
              ""
            )}
          </Container>

          {localStorage.getItem("token") ? (
            <AllArticlesSection />
          ) : (
            <div className="login-dialog mt-4">
              <div className="dialog-icon">
                <i className="bi bi-exclamation-triangle-fill"></i>
              </div>

              <h5 className="dialog-title">You are not logged in</h5>

              <p className="dialog-text">
                Please log in to access the articles and continue browsing.
              </p>

              <Link to="/loginPage">
                <button className="dialogBtn">Login</button>
              </Link>
            </div>
          )}
        </section>
        <Footer />
      </div>

      {/*Dialog Fields*/}
      <Modal show={showBlur} backdrop="static" onHide={() => setShowBlur(false)} centered>
        <Modal.Header closeButton className="justify-content-center">
          <Modal.Title className="AddArticleTitle w-100 text-center">
            Add Article <img src={logo} alt="logo" />
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <AddArticle />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AllArticles;
