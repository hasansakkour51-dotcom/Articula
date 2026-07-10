import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import './TopTestimonialsTile.css'
const TopTestimonialsTile = ({name}) => {
  return (
    <div className='TopTestimonialsTile d-flex flex-column align-items-center my-5'>
      <div className="Top">
        <p>In total, it was a big success, I would get emails about what a fantastic resource it was.</p>
      </div>
      <div className="bottom d-flex flex-column align-items-center">
          <h6>{name}</h6>
          <span>Chief Executive Officer of Netflix</span>
      </div>
    </div>
  )
}

export default TopTestimonialsTile