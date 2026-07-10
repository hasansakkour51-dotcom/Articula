import React, { useState, useEffect, useRef } from "react";
import { FaEllipsisV } from "react-icons/fa";
import { deleteArticle } from "../../../../../../features/allArticles/data/deleteArticle";
import emoji from "../../../../../../assets/images/emojiFeather.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ArticlesTile.css";
import Swal from "sweetalert2";

const ArticlesTile = ({ index, authorName, img, tag, title, id }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [loading, setLoading] = useState(false);

  const tileRef = useRef(null);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tileRef.current && !tileRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleViewDetails = () => {
    window.location.href = `/articleDetails/${id}`;
  };

  const handleDelete = async () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this article?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6341af",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (resultConfirm) => {
      if (resultConfirm.isConfirmed) {
        setLoading(true);
        const result = await deleteArticle(id);
        setLoading(false);
        if (result) {
          Swal.fire({
            title: "Success!",
            text: "Article deleted successfully!",
            icon: "success",
            confirmButtonColor: "#6341af",
          });
          window.location.reload();
        } else {
          Swal.fire({
            title: "Error",
            text: "Failed to delete article",
            icon: "error",
            confirmButtonColor: "#6341af",
          });
        }
      }
    });
  };

  const handleEdit = () => {
    window.location.href = `/editArticle/${id}`;
  };

  return (
    <div ref={tileRef} className="ArticlesTileWrapper position-relative">
      <div
        className={`ArticlesTile d-flex flex-column gap-3 position-relative ${
          showMenu ? "blurred" : ""
        }`}
      >
        <div className="imgWrapper">
          <img src={`https://tamkeen-dev.com${img}`} alt={authorName} />
        </div>
        <div className="d-flex flex-column align-items-start gap-2 ps-3">
          <div className="Science">
            <a
              href="#"
              style={{
                backgroundColor: index % 2 === 0 ? "#DBCCFC" : "#FFF9E5",
              }}
            >
              {tag}
            </a>
          </div>

          <p className="cardTitle">{title}</p>

          <div>
            <a href="#" className="nameArticle d-flex align-items-center">
              <img src={emoji} alt={authorName} /> {authorName}
            </a>
          </div>
        </div>

        <button className="btn btn-sm viewDetails" onClick={handleViewDetails}>
          View Details
        </button>

        <div className="actionIcon" onClick={(e) => e.stopPropagation()}>
          <FaEllipsisV onClick={toggleMenu} style={{ cursor: "pointer" }} />
        </div>
      </div>

      {showMenu && (
        <div className="overlay-buttons d-flex flex-column align-items-center justify-content-center">
          <button className="btn btn-sm editBtn mb-2" onClick={handleEdit}>
            {loading ? "Loading ..." : "Edit"}
          </button>
          <button className="btn btn-sm deleteBtn" onClick={handleDelete}>
            {loading ? "Loading ..." : "Delete"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ArticlesTile;
