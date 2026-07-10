import React, { useEffect, useState } from "react";
import { fetchFaq } from "./data/getFaqsList";
import "./css/dashboard.css";
import { FaQuestionCircle } from "react-icons/fa";
const FAQsPage = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        setLoading(true);
        const result = await fetchFaq(); 
        if (Array.isArray(result)) {
          setFaqs(result.slice(0, 5)); 
        }
      } catch (err) {
        console.error("Error fetching FAQs", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  return (
    <div className="faqsContainer">
      <h2 className="faqsTitle">
        <FaQuestionCircle style={{ marginInlineEnd: "8px", color: "#e67e22", marginBlockEnd: "8px" }} />
        Frequently Asked Questions
      </h2>
      {loading ? (
        <ul
          className="skeleton-grid d-grid gap-3"
          style={{
            gridTemplateColumns: "repeat(3, 1fr)",
            listStyle: "none",
            padding: 0,
          }}
        >
          {[...Array(6)].map((_, i) => (
            <li key={i} className="skeleton-card">
              <div className="skeleton skeleton-avatar"></div>
              <div className="skeleton skeleton-line medium"></div>
              <div className="skeleton skeleton-line short"></div>
              <div className="skeleton skeleton-line full"></div>
              <div className="skeleton skeleton-line full"></div>
              <div className="skeleton skeleton-line full"></div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="faqsGrid">
          {faqs.map((faq, index) => (
            <div key={index} className="faqCard">
              <h4 className="faqTitle">{faq.title}</h4>
              <p className="faqCategory">Category: {faq.category}</p>
              
              <div className="faqBody">
                {faq.body.replace(/<[^>]+>/g, "").slice(0, 200)}...
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FAQsPage;
