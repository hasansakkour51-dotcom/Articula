import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Container, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import img2 from "../../../assets/images/LOGO(14).png";
import img3 from "../../../assets/images/LOGO(15).png";
import img4 from "../../../assets/images/LOGO(16).png";
import img5 from "../../../assets/images/LOGO(17).png";
import img6 from "../../../assets/images/LOGO(18).png";
import img7 from "../../../assets/images/LOGO(19).png";
import "./Partner.css";

const Partner = () => {
  const images = [img2, img3, img4, img5, img6, img7];

  return (
    <>
      <h2 className="ourPartner text-center mb-4 mt-5">Our Partners</h2>
      <section className="Partner">
        <Container>
          <Row className="align-items-center">
            <Swiper
              loop={true}
              modules={[Pagination, Autoplay]}
              autoplay={{ delay: 3000 }}
              pagination={{ clickable: true }}
              slidesPerView={3}
              spaceBetween={30}
              className="height"
            >
              {images.map((img, i) => (
                <SwiperSlide key={i}>
                  <div className="partnerImg d-flex justify-content-center">
                    <img src={img} alt={`partner-${i}`} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Partner;
