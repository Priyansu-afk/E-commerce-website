import React from 'react'

import './Offers.css'; // Assuming you have a CSS file for styling 
import exclusive_image from '../Assets/exclusive_image.png'; // Assuming the image file is named correctly 
export const Offers = () => {
  return (
    <div className="offers">
        <div className="offers-left">
            <h1>Exclusive</h1>
            <h1>Offers for you</h1>
             <p>ONLY ON BEST SELLING PRODUCTS</p>
             <button><a href="/cart">Check now</a></button>
        </div>
        <div className="offers-right"></div>
        <img src={exclusive_image}></img>
    </div>
  )
}
