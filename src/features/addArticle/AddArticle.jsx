import React from "react";
import Header from "../../shared/ui/Header/Header";
import { Col, Container, Form, Row } from "react-bootstrap";
import Footer from "../../shared/ui/Footer/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { addArticle } from "./data/addArticle";
import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import "./AddArticle.css";
import { fetchAllTags } from "../allArticles/data/allTags";
import { fetchAllCategories } from "../allArticles/data/allCategories";
import { uploadImage } from "../addArticle/data/uploadImage";
import { uploadGalleryImage } from "../addArticle/data/upload_gallary_image";
import Swal from "sweetalert2";

const AddArticle = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedTagId, setSelectedTag] = useState(null);
  const [selectedCategoryId, setSelectedCategory] = useState(null);
  const [totalTags, setTotalTags] = useState([]);
  const [totalCategories, setTotalCategories] = useState([]);

  const [image, showImage] = useState(null);
  const [imageId, setImageId] = useState(null);

  const [galleryImagesUrls, showGalleryImagesUrls] = useState([]);
  const [galleryImagesIds, setGalleryImagesIds] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await addArticle(
      title,
      body,
      imageId,
      selectedTagId,
      selectedCategoryId,
      galleryImagesIds
    );
    setLoading(false);
    if (result) {
      Swal.fire({
        title: "Success!",
        text: "Article added successfully!",
        icon: "success",
        confirmButtonColor: "#6341af",
      });
      window.location.href = "/AllArticles";
    } else {
      Swal.fire({
        title: "Error",
        text: "Failed to add article",
        icon: "error",
        confirmButtonColor: "#6341af",
      });
    }
  };
  useEffect(() => {
    const loadAllTags = async () => {
      const allTags = await fetchAllTags();
      setTotalTags(allTags);
    };
    loadAllTags();
  }, []);

  // Fetching all categories
  useEffect(() => {
    const loadAllCategories = async () => {
      const allCategories = await fetchAllCategories();
      setTotalCategories(allCategories);
    };
    loadAllCategories();
  }, []);

  // Handlers
  const handleTagChange = (id) => {
    setSelectedTag(id);
  };

  const handleCategoryChange = (id) => {
    setSelectedCategory(id);
  };

  const setImage = async (image) => {
    setLoading(true);
    const result = await uploadImage(image);
    setLoading(false);
    if (result) {
      Swal.fire({
        title: "Success!",
        text: "Image uploaded successfully!",
        icon: "success",
        confirmButtonColor: "#6341af",
      });
      showImage(result.uri[0].url);
      setImageId(result.fid[0].value);
    } else {
      Swal.fire({
        title: "Error",
        text: "Failed to upload image",
        icon: "error",
        confirmButtonColor: "#6341af",
      });
    }
  };

  const setGalleryImages = async (images) => {
    setLoading(true);
    const resultFromAllImages = images.map((image) => {
      return uploadGalleryImage(image);
    });
    const result = await Promise.all(resultFromAllImages);
    setLoading(false);
    if (result) {
      Swal.fire({
        title: "Success!",
        text: "Images uploaded successfully!",
        icon: "success",
        confirmButtonColor: "#6341af",
      });

      showGalleryImagesUrls(result.map((image) => image.uri[0].url));
      setGalleryImagesIds(result.map((image) => image.fid[0].value));
    } else {
      Swal.fire({
        title: "Error",
        text: "Failed to upload images",
        icon: "error",
        confirmButtonColor: "#6341af",
      });
    }
  };
  return (
    <>
      <Container>
        <Row className="d-flex">
          <Form className="add-article-form" onSubmit={handleSubmit}>
            <Row className="gy-4">
              {loading ? (
                <>
                  {/* LEFT SIDE SKELETON */}
                  <Col lg={7}>
                    <div className="formSection p-4 rounded shadow-sm">
                      <div className="skeleton skeleton-line large mb-4"></div>
                      <div
                        className="skeleton skeleton-box mb-4"
                        style={{ height: "150px" }}
                      ></div>

                      <div className="skeleton skeleton-line medium mb-3"></div>
                      <div
                        className="skeleton skeleton-box mb-4"
                        style={{ height: "50px" }}
                      ></div>

                      <div className="skeleton skeleton-line medium mb-3"></div>
                      <div
                        className="skeleton skeleton-box mb-4"
                        style={{ height: "120px" }}
                      ></div>
                    </div>
                  </Col>

                  {/* RIGHT SIDE SKELETON */}
                  <Col lg={5}>
                    <div className="form-section p-4 rounded shadow-sm">
                      <div className="skeleton skeleton-line medium mb-4"></div>

                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="skeleton skeleton-line short mb-3"
                        ></div>
                      ))}

                      <div className="skeleton skeleton-line medium mt-4 mb-4"></div>

                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="skeleton skeleton-line short mb-3"
                        ></div>
                      ))}
                    </div>
                  </Col>

                  <div className="text-center mt-4">
                    <div className="skeleton skeleton-button"></div>
                  </div>
                </>
              ) : (
                <>
                  {/* LEFT SIDE */}
                  <Col lg={7}>
                    <div className="formSection p-4 rounded shadow-sm">
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold">
                          Article Title
                        </Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter article title"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="inputLarge"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold">
                          Article Body
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={6}
                          placeholder="Write your content here..."
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          className="inputLarge"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold">Main Image</Form.Label>
                        <input
                          type="file"
                          accept="image/png, image/jpeg"
                          onChange={(e) => setImage(e.target.files[0])}
                          className="form-control"
                        />
                      </Form.Group>

                      {image && (
                        <div className="previewBox mb-4">
                          <img
                            src={`https://tamkeen-dev.com${image}`}
                            alt="Preview"
                            className="previewImage"
                          />
                        </div>
                      )}

                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold">
                          Gallery Images
                        </Form.Label>
                        <input
                          multiple
                          type="file"
                          accept="image/png, image/jpeg"
                          onChange={(e) =>
                            setGalleryImages(Array.from(e.target.files))
                          }
                          className="form-control"
                        />

                        <div className="galleryPreview mt-3">
                          {galleryImagesUrls?.map((imageUrl) => (
                            <img
                              key={imageUrl}
                              src={`https://tamkeen-dev.com${imageUrl}`}
                              className="galleryThumb"
                            />
                          ))}
                        </div>
                      </Form.Group>
                    </div>
                  </Col>

                  {/* RIGHT SIDE */}
                  <Col lg={5}>
                    <div className="form-section p-4 rounded shadow-sm">
                      <h5 className="sectionTitle mb-3">Tags</h5>
                      <div className="options-box mb-4">
                        <Form.Check
                          type="radio"
                          name="tags"
                          label="None"
                          checked={selectedTagId === null}
                          onChange={() => setSelectedTag(null)}
                          className="option-item"
                        />

                        {totalTags.map((tag) => (
                          <Form.Check
                            key={tag.id}
                            type="radio"
                            name="tags"
                            label={tag.name}
                            checked={selectedTagId === tag.id}
                            onChange={() => handleTagChange(tag.id)}
                            className="option-item"
                          />
                        ))}
                      </div>

                      <h5 className="mb-3 sectionTitle">Categories</h5>
                      <div className="options-box">
                        <Form.Check
                          type="radio"
                          name="categories"
                          label="None"
                          checked={selectedCategoryId === null}
                          onChange={() => setSelectedCategory(null)}
                          className="option-item"
                        />

                        {totalCategories.map((cat) => (
                          <Form.Check
                            key={cat.id}
                            type="radio"
                            name="categories"
                            label={cat.name}
                            checked={selectedCategoryId === cat.id}
                            onChange={() => handleCategoryChange(cat.id)}
                            className="option-item"
                          />
                        ))}
                      </div>
                    </div>
                  </Col>

                  <div className="text-center mt-4">
                    <Button type="submit" className="submitBtn px-5 py-2">
                      {loading ? "Saving..." : "Submit Article"}
                    </Button>
                  </div>
                </>
              )}
            </Row>
          </Form>
        </Row>
      </Container>
    </>
  );
};

export default AddArticle;
