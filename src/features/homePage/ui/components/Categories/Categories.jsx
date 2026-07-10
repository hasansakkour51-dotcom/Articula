import React from "react";
import odd from "../../../../../assets/images/odd.png";
import even from "../../../../../assets/images/even.png";
import "./Categories.css";
import CategoriesTile from "./CategoriesTile/CategoriesTile";
import { Container, Row } from "react-bootstrap";
import { fetchTags } from "../../../data/categoriesServices";
import { useEffect, useState } from "react";

const Categories = () => {
  const categoriesList = [
    { id: 5, title: "Finance & Accounting", imgSrc: odd, bgColor: "#F3EFFE" },
    { id: 6, title: "IT & Software", imgSrc: even, bgColor: "#FFFBEE" },
  ];

  const [categories, setCategories] = useState(categoriesList);

  useEffect(() => {
    const loadTags = async () => {
      const fetchedTags = await fetchTags();

      const apiCategories = fetchedTags.map((tag, index) => ({
        id: tag.id,
        title: tag.name,
        imgSrc: index % 2 === 0 ? odd : even,
        bgColor: index % 2 === 0 ? "#F3EFFE" : "#FFFBEE",
      }));
      const finalCategories = [...categoriesList, ...apiCategories];
      setCategories(finalCategories);
    };

    loadTags();
  }, []);

  return (
    <Container>
      <Row>
        <div
          className="headingBranches d-flex justify-content-between align-items-center"
          data-aos="fade-up"
        >
          <p className="d-flex align-items-center gap-2">
            <a href="">Browse All</a> We have more category & subcategory.
          </p>
          <h4>
            Browse Our Articles <span>Categories</span>
          </h4>
        </div>
        <div className="gridCategories" data-aos="zoom-in" data-aos-delay="300">
          {categories.map((category) => (
            <CategoriesTile
              key={category.id}
              title={category.title}
              imgSrc={category.imgSrc}
              bgColor={category.bgColor}
            />
          ))}
        </div>
      </Row>
    </Container>
  );
};

export default Categories;
