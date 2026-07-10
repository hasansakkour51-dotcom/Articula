import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './JoinUsTile.css'
const JoinUsTile = ({img, heading, description}) => {
  return (
    <div className='joinUsTile'>
      <div className=' d-flex flex-column align-items-center'>
        <img src={img} alt={heading} />
      </div>
      <h4>{heading}</h4>
      <p>{description}</p>
    </div>
  )
}

export default JoinUsTile