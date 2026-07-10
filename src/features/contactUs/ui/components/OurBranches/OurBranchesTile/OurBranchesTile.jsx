import React from 'react'
import './OurBranchesTile.css'
const OurBranchesTile = ({headCard, footCard, img}) => {
  return (
    <div className='OurBranchesTile'>
        <h5>{headCard}</h5>
        <img src={img} alt="" />
        <p>{footCard}</p>
        
    </div>
  )
}

export default OurBranchesTile