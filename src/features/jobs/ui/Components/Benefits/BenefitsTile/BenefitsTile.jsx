import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import './BenefitsTile.css'

const BenefitsTile = ({img, heading, description, bgColor}) => {
  return (
    <div style={{backgroundColor: bgColor}} className='benefitsTile d-flex flex-column align-items-center gap-2'>
        <img src={img} alt={heading} />
        <h4>{heading}</h4>
        <p>{description}</p>
    </div>
  )
}

export default BenefitsTile