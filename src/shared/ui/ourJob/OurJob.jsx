import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import { fetchJob } from "../../../features/homePage/data/ourJobServices";
import OurJobTile from "./ourJobTile/OurJobTile";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "./OurJob.css";
const OurJob = () => {
  const [job, setJob] = useState([]);

  useEffect(() => {
    const loadJob = async () => {
      const fetchedJob = await fetchJob();
      setJob(fetchedJob);
    };
    loadJob();
  }, []);
  return (
    <>
      <Container fluid>
        <div className="headingArticles mt-5">
          <h4>Our Job Opprtunities</h4>
        </div>
      </Container>

      <section className="ourJob mb-5">
        <Container>
          <Row>
            <div className="swiperWrapper">
              <Swiper
                className="height"
                spaceBetween={20}
                slidesPerView={3}
                loop={true}
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
               autoplay={{ delay: 3000 }}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 10 },
                  768: { slidesPerView: 2, spaceBetween: 15 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                  1400: { slidesPerView: 3, spaceBetween: 25 },
                }}
              >
                {job.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="gridJobTile p-4">
                      <OurJobTile name={item.name} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default OurJob;
