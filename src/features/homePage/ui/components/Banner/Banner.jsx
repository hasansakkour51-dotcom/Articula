import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Col, Container, Row } from 'react-bootstrap';
import './Banner.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { banners } from "../../../data/bannerServices";
import { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  const [banner, setBanner] = useState([]);
  useEffect(() => {
    setBanner(banners);
  }, []);
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      loop={true}
    >
      {banner.map((banner, index) => (
        <SwiperSlide key={index}>
          <div className="Banner mt-5">
            <Container>
              <Row className='align-items-center flex-lg-row flex-md-row flex-sm-column-reverse'>
                <Col lg={6} md={6} sm={12}>
                  <div className="contentBanner d-flex flex-column gap-3">
                    <h1>{banner.heading}</h1>
                    <span className="line"></span>
                    <p>{banner.description}</p>
                    <div className="linkBanner d-flex align-items-center gap-3">
                      <a href="">Start Reading</a>
                      <a href="">Create Account</a>
                    </div>
                  </div>
                </Col>
                <Col lg={4} md={6} sm={12}>
                  <div className="bannerRight d-flex  position-relative">
                    <div>
                      <img src={banner.highAnglePlantImg} alt="plant" />
                    </div>
                    <div>
                      <img src={banner.businessManImg} alt="business man" />
                    </div>
                    <div>
                      <img src={banner.digitalTabletImg} alt="tablet" />
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Banner;