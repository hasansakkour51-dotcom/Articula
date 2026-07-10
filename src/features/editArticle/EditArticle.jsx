import Header from "../../shared/ui/Header/Header";
import { Col, Container, Form, Row } from "react-bootstrap";
import Footer from "../../shared/ui/Footer/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { editArticle } from "./data/edit_article";
import { useState, useEffect } from "react";

import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import "./EditArticle.css";
import { fetchArticleById } from "../articleDetails/data/articleDetailsServices";
import { fetchAllTags } from "../allArticles/data/allTags";
import { fetchAllCategories } from "../allArticles/data/allCategories";
import Swal from "sweetalert2";
import logo from "../../assets/images/Simplification2.png";

const EditArticle = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tagId, setTagId] = useState(null);
  const [categoryId, setCategoryId] = useState(null);

  const [totalTags, setTotalTags] = useState([]);
  const [totalCategories, setTotalCategories] = useState([]);
  const [firstLoading, setFirstLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      setFirstLoading(true);
      const article = await fetchArticleById(id);
      setFirstLoading(false);
      if (article) {
        setTitle(article.title[0].value);
        setBody(article.body[0].value);
        setTagId(Number(article.field_tags[0].target_id));
        setCategoryId(article.field_category[0].target_id);
        console.log(article.field_category[0].target_id);
      }
    };

    fetchArticle();
  }, [id]);

  useEffect(() => {
    const loadAllTags = async () => {
      const allTags = await fetchAllTags();
      setTotalTags(allTags);
    };
    loadAllTags();
  }, []);

  // Fetching all categories
  useEffect(() => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const loadAllCategories = async () => {
      await wait(2000);
      const allCategories = await fetchAllCategories();
      setTotalCategories(allCategories);
    };

    loadAllCategories();
  }, []);

  const handleTagChange = (id) => {
    setTagId(id);
  };

  const handleCategoryChange = (id) => {
    setCategoryId(id);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await editArticle(id, title, body, tagId, categoryId);
    setLoading(false);
    if (result) {
      Swal.fire({
        title: "Success!",
        text: "Article edited successfully!",
        icon: "success",
        confirmButtonColor: "#6341af",
      }).then(() => {
        window.location.href = "/AllArticles";
      });
    } else {
      Swal.fire({
        title: "Error",
        text: "Failed to edit article",
        icon: "error",
        confirmButtonColor: "#6341af",
      });
    }
  };

  return (
    <>
      <Header />

      {firstLoading ? (
        <div className="loaderWrapper">
          <div className="spinner"></div>
          <p className="loaderText">Loading...</p>
        </div>
      ) : (
        <>
          <div className="editArticle headingArticle">
            <h4>Edit Article</h4>
          </div>
          <Container>
            <Row className="py-3 justify-content-center">
              <Col lg={8}>
                <Form className="mb-5 editForm" onSubmit={handleSubmit}>
                  <h3 className="editArticleTitle d-flex align-items-center">
                   
                    Edit Article <img src={logo} alt="logo" />
                  </h3>
                  <Form.Group>
                    <Form.Label>Enter The New Title :</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </Form.Group>{" "}
                  <Form.Group>
                    <Form.Label>Enter The New Body :</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder="Enter body"
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      className="mb-5"
                      required
                    />
                  </Form.Group>{" "}
                  <Row className="mt-4">
                    <Col lg={4}>
                      <h5 className="mb-3">Enter New Tags :</h5>

                      {totalTags.map((tag) => (
                        <Form.Check
                          key={tag.id}
                          type="radio"
                          name="tags"
                          id={`tag-${tag.id}`}
                          label={tag.name}
                          checked={tagId === Number(tag.id)}
                          onChange={() => handleTagChange(Number(tag.id))}
                        />
                      ))}
                    </Col>

                    <Col lg={4}>
                      <h5 className="mb-3">Enter New Categories :</h5>

                      {totalCategories.map((cat) => (
                        <Form.Check
                          key={cat.id}
                          type="radio"
                          name="categories"
                          id={`cat-${Number(cat.id)}`}
                          label={cat.name}
                          checked={categoryId === Number(cat.id)}
                          onChange={() => handleCategoryChange(Number(cat.id))}
                        />
                      ))}
                    </Col>
                  </Row>
                  {loading ? (
                    <Button type="submit" variant="primary" disabled>
                      Loading...
                    </Button>
                  ) : (
                    <Button type="submit" variant="primary" className="mt-4">
                      Submit
                    </Button>
                  )}
                </Form>
              </Col>
            </Row>
          </Container>
        </>
      )}
      <Footer />
    </>
  );
};

export default EditArticle;
