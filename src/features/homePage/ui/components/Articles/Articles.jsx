import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Articles.css";
import { Container, Col, Row } from "react-bootstrap";
import ArticlesTile from "./ArticlesTile/ArticlesTile";
import { fetchArticles } from "../../../data/articlesServices";
import { Link } from "react-router-dom";

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      setFailure(null);
      try {
        const fetchedArticles = await fetchArticles();
        setLoading(false);

        console.log("Fetched Articles:", fetchedArticles);

        if (fetchedArticles instanceof Error) {
          setFailure(fetchedArticles.message);
          return;
        }

        if (Array.isArray(fetchedArticles)) {
          setArticles(fetchedArticles);
          return;
        }

        if (fetchedArticles.rows && Array.isArray(fetchedArticles.rows)) {
          setArticles(fetchedArticles.rows);
          return;
        }

        if (fetchedArticles.data && Array.isArray(fetchedArticles.data)) {
          setArticles(fetchedArticles.data);
          return;
        }

        setFailure("No data returned from server");
      } catch (err) {
        setLoading(false);
        setFailure(err.message);
      }
    };
    loadArticles();
  }, []);

  const token = localStorage.getItem("token");

  return (
    <section className="Articles" data-aos="fade-up" data-aos-delay="800">
      <Container fluid>
        <div className="headingArticle">
          <h4>Latest Articles</h4>
        </div>
      </Container>
      <Container>
        <Row>
          {loading ? (
            <div className="loaderWrapper">
              <div className="spinner"></div>
              <p className="loaderText">Loading...</p>
            </div>
          ) : failure ? (
            <div style={{ textAlign: "center", padding: "20px", color: "red" }}>
              <h5>Error: {failure}</h5>
            </div>
          ) : articles.length > 0 ? (
            <div className="articlesGrid">
              {articles.slice(0, 4).map((article, i) => (
                <ArticlesTile
                  key={article.id}
                  id={article.id}
                  index={i}
                  authorName={article.author}
                  img={article.field_image}
                  tag={article.field_tags[0]}
                  title={article.title}
                  body={article.body}
                />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: "center" }}>No articles available</p>
          )}
        </Row>
      </Container>

      <div className="viewMore">
        <Link to="/AllArticles">View More</Link>
      </div>
    </section>
  );
};

export default Articles;
