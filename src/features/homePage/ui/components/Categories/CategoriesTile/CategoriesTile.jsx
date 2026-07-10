import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './CategoriesTile.css'


const CategoriesTile = ({title, imgSrc, bgColor}) => {
  
  return (
    <div className='d-flex flex-column align-items-center'>
      <div className='topTile'>
        <img src={imgSrc} alt={title} />
      </div>
      <div className='bottomTile d-flex flex-column align-items-center' style={{ backgroundColor: bgColor }}>
        <h3>{title}</h3>
        <p>
          Discover high-quality articles written by experts and creators.
        </p>
      </div>
    </div>
  )
}

export default CategoriesTile