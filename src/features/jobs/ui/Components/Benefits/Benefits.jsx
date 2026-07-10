import React from 'react'
import { Container,Row } from 'react-bootstrap'
import "bootstrap/dist/css/bootstrap.min.css";
import "./Benefits.css"
import BenefitsTile from './BenefitsTile/BenefitsTile'
import { benefits } from '../../../data/benefitsServices'
import img from '../../../../../assets/images/Vector4.png'
import { useState, useEffect } from "react";
const Benefits = () => {
    const [benefit, setBenefits] = useState([]);
    useEffect(() => {
        setBenefits(benefits);
    }, []);
  return (
    <section className='Benefits  position-relative' >
        <Container>
            <Row>
                <div className='benefitsHeading'>
                    <h2>Our Perks & Benefits</h2>
                </div>
                <div className="benefitsGrid my-5" style={{backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center"}} data-aos="fade-down">
                    {benefit.map((item, index) => {
                        return (
                            <BenefitsTile
                            key={index}
                            img={item.img}
                            heading={item.heading}
                            description={item.description}
                            bgColor={item.bgColor}
                        />
                    )
                })}
                </div>
            </Row>
        </Container>
    </section>
  )
}

export default Benefits