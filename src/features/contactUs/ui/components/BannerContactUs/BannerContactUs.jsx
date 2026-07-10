import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import bg from "../../../../../assets/images/bgContact.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./BannerContactUs.css";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from "react";
import { bannersContactUs } from "../../../data/bannersContactUsServices";
const BannerContactUs = () => {
  const [bannerContact, setBannerContact] = useState([]);
  useEffect(() => {
    setBannerContact(bannersContactUs);
  }, []);
  return (
    <section
      className="BannerContactUs"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#4C3387",
      }}
    >
      <Container>
        <Row>
          <Swiper
            modules={[Pagination, Autoplay]}
            autoplay={{ delay: 3000 }}
            loop={true}
          >
            {bannerContact.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="contentBannerContactUs d-flex flex-column gap-3">
                  <h1  data-aos="fade-right" >{slide.heading}</h1>
                  <p  data-aos="fade-right">{slide.description}</p>
                  <Col lg={4}>
                    <Button   data-aos="fade-right" className="copyEmail"> Copy Email</Button>
                  </Col>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Row>
      </Container>
    </section>
  );
};

export default BannerContactUs;
