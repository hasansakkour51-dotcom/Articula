import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./BannerAbout.css";
import { bannerAbout } from "../../../data/bannerAboutServices";
import { useState, useEffect } from "react";

const BannerAbout = () => {
  const [bannerAboutUs, setBanner] = useState([]);
  useEffect(() => {
    setBanner(bannerAbout);
  }, []);

  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 10000 }}
      loop={true}
    >
      {bannerAboutUs.map((banner, index) => (
        <SwiperSlide key={index}>
          <div className="BannerAbout ">
            <Container>
              <Row className=" flex-lg-row flex-md-row flex-sm-column-reverse">
                <Col lg={6} md={6} sm={12}>
                  <div className="contentBanner d-flex flex-column gap-3">
                    <p  data-aos="fade-up" data-aos-delay="50">{banner.date}</p>
                    <h1  data-aos="fade-up" data-aos-delay="50">{banner.heading}</h1>
                    <span className="line"></span>
                    <p  data-aos="fade-up" data-aos-delay="50">{banner.description}</p>
                  </div>
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <div className="bannerAboutRight mt-5">
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      pagination={{ clickable: true }}
                      direction="vertical"
                      style={{ height: "100%", width: "100%" }}
                    >
                      {bannerAbout.map((innerBanner, innerIndex) => (
                        <Col lg={12}>
                          <SwiperSlide key={innerIndex} className="height">
                            <div className=""  data-aos="fade-up" data-aos-delay="50">
                              <img
                                src={innerBanner.BannerImg}
                                alt={innerBanner.heading}
                              />
                            </div>
                          </SwiperSlide>
                        </Col>
                      ))}
                    </Swiper>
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

export default BannerAbout;
