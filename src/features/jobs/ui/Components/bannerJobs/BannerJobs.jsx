import React from "react";
import { bannerJobs } from "../../../data/bannerJobsServices";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaAngleDoubleRight } from "react-icons/fa";
import { Col, Container, Row } from "react-bootstrap";
import { SwiperSlide, Swiper } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "./BannerJobs.css";
const BannerJobs = () => {
  const [bannerJob, setBannerJobs] = useState([]);
  useEffect(() => {
    setBannerJobs(bannerJobs);
  }, []);
  return (
    <>
    <section className="BannerJobs pt-5">
      <Container>
        <Row>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 10000 }}
            loop={true}
          >
            {bannerJob.map((item, index) => (
              <SwiperSlide key={index}>
                <Row className="d-flex flex-lg-row flex-md-row flex-sm-column-reverse align-items-center">
                  <Col lg={6}>
                    <div className="BannerJobsContent d-flex flex-column gap-3" >
                      <h1  data-aos="fade-right" data-aos-delay="50">{item.heading}</h1>
                      <p  data-aos="fade-right" data-aos-delay="50">{item.description}</p>
                      <Col lg={4}>
                        <a href="#" className="viewPositions d-flex align-items-center gap-2"  data-aos="fade-right" data-aos-delay="50">
                          {item.link} <FaAngleDoubleRight />
                        </a>
                      </Col>
                    </div>
                  </Col>

                  <Col lg={6}>
                    <div className="BannerJobsImg" data-aos="zoom-in" data-aos-delay="200">
                      <img src={item.bannerImg} alt="banner" />
                    </div>
                  </Col>
                </Row>
              </SwiperSlide>
            ))}
          </Swiper>
        </Row>
      </Container>
      
    </section>
    
    </>
  );
};

export default BannerJobs;
