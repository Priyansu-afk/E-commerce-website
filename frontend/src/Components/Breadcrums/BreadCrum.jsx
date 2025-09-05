import React from 'react'

import './Breadcrum.css'; // Assuming you have a CSS file for styling
import arrow_icon from '../Assets/breadcrum_arrow.png'; // Adjust the path as necessary
 const BreadCrum = (props) => {
    const { product } = props; // Destructure product from props
  return (
    <div className="breadcrum">
    Home <img src={arrow_icon} alt="arrow icon" /> SHOP <img src={arrow_icon} alt="arrow icon" /> {product.category} <img src={arrow_icon} alt="arrow icon" /> {product.name}
    </div>
  )
}
export default BreadCrum;



