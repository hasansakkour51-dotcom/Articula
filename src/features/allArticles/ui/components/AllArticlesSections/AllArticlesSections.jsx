import ArticlesTile from "../../../../homePage/ui/components/Articles/ArticlesTile/ArticlesTile";
import { fetchAllArticles } from "../../../data/allArticles";
import { useEffect, useState } from "react";
import { Container, Row, Pagination, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { fetchAllTags } from "../../../data/allTags";
import { fetchAllCategories } from "../../../data/allCategories";
import Select from "react-select";

import "./AllArticlesSection.css";
import { FaFilter } from "react-icons/fa";
const AllArticlesSection = () => {
  const [allArticles, setArticles] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTags, setTotalTags] = useState([]);
  const [totalCategories, setTotalCategories] = useState([]);

  const [currentPage, setCurrentPage] = useState(0);
  const [sortOrder, setSortOrder] = useState("DESC");
  const [selectedTagId, setSelectedTag] = useState(null);
  const [selectedCategoryId, setSelectedCategory] = useState(null);
  const [searchedQuery, setSearchedQuery] = useState(null);
  const [searchInput, setSearchInput] = useState(""); // local input state

  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    const loadAllArticles = async () => {
      setLoading(true);
      setFailure(null); // reset error state
      try {
        const params = {
          page: currentPage,
          sort_order: sortOrder,
          ...(selectedTagId ? { tag: selectedTagId } : {}),
          ...(selectedCategoryId ? { category: selectedCategoryId } : {}),
          ...(searchedQuery ? { search: searchedQuery } : {}),
        };

        const fetchedAllArticlesData = await fetchAllArticles(params);
        setLoading(false);

        // إذا رجع Error object
        if (fetchedAllArticlesData instanceof Error) {
          setFailure(fetchedAllArticlesData.message);
          return;
        }

        // إذا الـ API رجع بدون بيانات
        if (!fetchedAllArticlesData.rows) {
          setFailure("No data returned from server");
          return;
        }

        setArticles(fetchedAllArticlesData.rows);
        setTotalPages(fetchedAllArticlesData.pager.total_pages);
      } catch (err) {
        setLoading(false);
        setFailure(err.message);
      }
    };
    loadAllArticles();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [
    currentPage,
    sortOrder,
    selectedTagId,
    selectedCategoryId,
    searchedQuery,
  ]);

  // Fetching all tags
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

  const handleOnSearchSubmit = (e) => {
    e.preventDefault();
    setSearchedQuery(searchInput);
    setCurrentPage(0);
  };

  return (
    <Container className="mt-4">
      <Row className="align-items-start">
        {/* Sidebar */}
        <Col lg={3}>
          <div className="sidebarWrapper">
            {/* Search */}
            <div className="sidebarSection">
              <h3 className="Filter">
                <FaFilter style={{ marginRight: "8px" }} />
                Filters
              </h3>
              <h5 className="Search">Search</h5>
              <Form onSubmit={handleOnSearchSubmit} className="d-flex">
                <Form.Control
                  type="text"
                  placeholder="Search articles..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <Button type="submit" className="searchBtn">
                  Go
                </Button>
              </Form>
            </div>

            {/* Categories */}
            <div className="sidebarSection">
              <h5>Categories</h5>
              <Form.Check
                type="radio"
                name="categories"
                label="None"
                checked={selectedCategoryId === null}
                onChange={() => setSelectedCategory(null)}
              />
              {totalCategories.map((cat) => (
                <Form.Check
                  key={cat.id}
                  type="radio"
                  name="categories"
                  label={cat.name}
                  checked={selectedCategoryId === cat.id}
                  onChange={() => handleCategoryChange(cat.id)}
                />
              ))}
            </div>

            {/* Tags */}
            <div className="sidebarSection">
              <h5>Tags</h5>
              <Form.Check
                type="radio"
                name="tags"
                label="None"
                checked={selectedTagId === null}
                onChange={() => setSelectedTag(null)}
              />
              {totalTags.map((tag) => (
                <Form.Check
                  key={tag.id}
                  type="radio"
                  name="tags"
                  label={tag.name}
                  checked={selectedTagId === tag.id}
                  onChange={() => handleTagChange(tag.id)}
                />
              ))}
            </div>

            {/* Sort */}
            <div className="sidebarSection">
              <h5>Sort</h5>

              <Select
                value={{ value: sortOrder, label: sortOrder }}
                onChange={(option) => setSortOrder(option.value)}
                options={[
                  { value: "ASC", label: "ASC" },
                  { value: "DESC", label: "DESC" },
                ]}
                placeholder="Sort"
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
                  singleValue: (base) => ({
                    ...base,
                    color: "#FFFFFF",
                    font: "500 13px/140% 'Roboto', sans-serif ",
                  }),
                }}
              />
            </div>

            {/* Pagination */}
            <div className="sidebarSection">
              <h5>Pages</h5>

              <Select
                value={{ value: currentPage, label: `Page ${currentPage + 1}` }}
                onChange={(option) => {
                  setLoading(true);
                  setCurrentPage(option.value);
                }}
                isDisabled={loading}
                options={[...Array(totalPages)].map((_, i) => ({
                  value: i,
                  label:
                    loading && i === currentPage
                      ? "Loading..."
                      : `Page ${i + 1}`,
                }))}
                placeholder="Pages"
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
                  singleValue: (base) => ({
                    ...base,
                    color: "#FFFFFF",
                    font: "500 13px/140% 'Roboto', sans-serif ",
                  }),
                }}
              />
            </div>
          </div>
        </Col>

        {/* Articles Grid */}
        <Col lg={9}>
          <div className="allArticles  " data-aos="fade-up" data-aos-delay="50">
            {loading ? (
              <div className="loaderWrapper">
                <div className="spinner"></div>
                <p className="loaderText">Loading...</p>
              </div>
            ) : failure ? (
              <div
                style={{ textAlign: "center", padding: "20px", color: "red" }}
              >
                <h5>Error: {failure}</h5>
              </div>
            ) : allArticles.length > 0 ? (
              allArticles.map((article, i) => (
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
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "20px" }}>
                <h5>No articles found</h5>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AllArticlesSection;
