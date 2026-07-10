import React, { useEffect, useState } from "react";
import { getArticlesList } from "./data/getTotalArticles";
import Swal from "sweetalert2";
import "./css/dashboard.css";
import { FaNewspaper } from "react-icons/fa";
import ArticlesTile from "../homePage/ui/components/Articles/ArticlesTile/ArticlesTile";
const ArticlesPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pager, setPager] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      const result = await getArticlesList(0, 5);
      if (result.success) {
        setArticles(result.data);
        setPager(result.pager);
      }
      setLoading(false);
    };
    fetchArticles();
  }, []);

  return (
    <div className="articlesContainer">
      <h2 className="articlesTitle">
        <FaNewspaper style={{ marginRight: "8px" }} />
        Latest Articles
      </h2>{" "}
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
        <div className="articlesGridDashboard">
          {articles.map((article, index) => (
            <ArticlesTile
              key={article.id}
              index={index}
              id={article.id}
              title={article.title}
              authorName={article.author}
              img={article.field_image}
              tag={article.field_tags?.[0]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ArticlesPage;
