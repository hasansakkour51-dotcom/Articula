import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchArticleById } from "./data/articleDetailsServices";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./ArticleDetails.css";
import Header from "../../shared/ui/Header/Header";

const ArticleDetails = () => {
  const { id } = useParams();
  console.log(id);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    Fancybox.bind("[data-fancybox='gallery']", {
      Toolbar: {
        display: [
          "close", 
        ],
      },
      Carousel: {
        Navigation: true, 
      },
    });

    return () => {
      Fancybox.unbind("[data-fancybox='gallery']");
      Fancybox.close();
    };
  }, []);
  useEffect(() => {
    const loadArticle = async () => {
      setLoading(true);
      const data = await fetchArticleById(id);
      setArticle(data);
      setLoading(false);
    };
    loadArticle();
  }, [id]);

  if (loading)
    return (
      <div className="loaderWrapper mt-5">
        <div className="spinner"></div>
        <p className="loaderText">Loading...</p>
      </div>
    );
  if (!article) return <p>No article found</p>;

  const title = article.title?.[0]?.value;
  const body = article.body?.[0]?.processed;
  const mainImage = article.field_image?.[0]?.url;
  const gallery = article.field_gallery || [];

  return (
    <>
      <Header />

      <div
        className="bannerDetails"
        style={{ backgroundImage: `url(${mainImage})` }}
      >
        <Container>
          <Row>
            <Col lg={6}>
              <h1 className="articleTitle mb-4">{title}</h1>
            </Col>
          </Row>
        </Container>
      </div>
      <Container className="my-5">
        {mainImage && (
          <div className="text-center mb-4">
            <img src={mainImage} alt="Main" className="article-main-image" />
          </div>
        )}

        <div
          className="articleBody my-4"
          dangerouslySetInnerHTML={{ __html: body }}
        />

        <Row>
          <div className="gallerySection mt-5">
            <h3 className="galleryTitle mb-3">Gallery</h3>

            <Row>
              <div className="galleryGrid">
                {gallery.map((img, i) => (
                  <div key={i} className="galleryItem">
                    <a data-fancybox="gallery" href={img.url}>
                      <img
                        src={img.url}
                        alt={img.alt || `Gallery ${i + 1}`}
                        className="galleryImage"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </Row>
          </div>
        </Row>
      </Container>
    </>
  );
};

export default ArticleDetails;
