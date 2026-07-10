import React, { useEffect, useState } from "react";
import logo from "../../assets/images/Simplification2.png";
import Header from "../../shared/ui/Header/Header";
import { Col, Container, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Accordion from "react-bootstrap/Accordion";
import { fetchFaq } from "./data/faqServices";
import "./Faq.css";
import Footer from "../../shared/ui/Footer/Footer";
import { fetchFaqLinks } from "./data/faqLinksServices";

const Faq = () => {
  const [faq, setFaq] = useState([]);
  const [faqLink, setFaqLink] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  const [loadingLinks, setLoadingLinks] = useState(true);
  const [loadingFaq, setLoadingFaq] = useState(false);

  useEffect(() => {
    const loadFaqLinks = async () => {
      setLoadingLinks(true);
      const data = await fetchFaqLinks();
      if (Array.isArray(data)) {
        setFaqLink(data);
        if (data.length > 0) {
          handleCategoryClick(data[0].id);
        }
      }
      setLoadingLinks(false);
    };
    loadFaqLinks();
  }, []);

  const handleCategoryClick = async (id) => {
    setActiveCategory(id);

    setLoadingFaq(true);
    const allFaq = await fetchFaq();
    const filteredFaq = allFaq.filter(
      (item) => item.category_id === id.toString()
    );
    setFaq(filteredFaq);
    setLoadingFaq(false);
  };

  return (
    <>
      <Header />

      <div className="headingFaq">
        <Container>
          <a href="" className="d-flex align-items-center gap-1">
            Home/ <span>FAQS</span>
          </a>
        </Container>
      </div>

      <Container>
        <Row className="my-5 justify-content-between align-items-start">
          <Col lg={4} className="categorisFaq mt-5">
            <ul className="faqList d-flex flex-column m-0 gap-2">
              {loadingLinks
                ? [...Array(4)].map((_, i) => (
                    <li key={i} className="skeleton-card">
                      
                      <div className="skeleton skeleton-line short"></div>
                      
                    </li>
                  ))
                : faqLink.map((item) => (
                    <li
                      key={item.id}
                      className={activeCategory === item.id ? "active" : ""}
                      onClick={() => handleCategoryClick(item.id)}
                      style={{ cursor: "pointer" }}
                    >
                      {item.name}
                    </li>
                  ))}
            </ul>
          </Col>

          <Col lg={8} className="mb-5">
            <h2 className="headingFaqs d-flex align-items-center mb-2">
              FAQS <img src={logo} alt="" />
            </h2>

            {loadingFaq ? (
              [...Array(3)].map((_, i) => (
                <li key={i} className="skeleton-card mb-3">
                  <div className="skeleton skeleton-line medium"></div>
                </li>
              ))
            ) : (
              <Accordion defaultActiveKey="0" className="accordionFaq mb-5">
                {faq.map((item, index) => (
                  <Accordion.Item eventKey={index} key={item.id}>
                    <Accordion.Header>{item.title}</Accordion.Header>
                    <Accordion.Body>{item.body}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            )}
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
};

export default Faq;
