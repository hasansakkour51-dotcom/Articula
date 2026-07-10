import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./TopTestimonials.css";

import TopTestimonialsTile from "./TopTestimonialsTile/TopTestimonialsTile";
import { fetchTestimonials } from "../../../data/TopTestimonialsServices";

const TopTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => {
    const loadTestimonials = async () => {
      const fetchedTestimonials = await fetchTestimonials();
      setTestimonials(fetchedTestimonials);
    };
    loadTestimonials();
  }, []);
  return (
    <section className="TopTestimonials my-5">
       <div className='headingArticle'>
        <h4>Top Testimonials</h4>
      </div>
      <Container>
        <Row>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="TopTestimonialsContent">
                  {testimonials.map((testimonial) => (
                    <TopTestimonialsTile name={testimonial.name} />
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Row>
      </Container>
    </section>
  );
};

export default TopTestimonials;
