// import React from 'react'

// import  './DescriptionBox.css'
//  const DescriptionBox = () => {
//   return (
//     <div className="descriptionbox">
//         <div className="descriptionbox-navigator">
//             <div className="descriptionbox-nav-box">Description</div>
//             <div className="desscription-nav-box fade">Reviews(122)</div>
//         </div>
//         <div className="descriptionbox-description">
//             <p>
//                 An ecommerce website is an  online platform  that facilitating 
//                 buying and selling of product or services over the internet serves as a virtual 
//                 marketplace where businesses and conduct transitions without the need for a physical pressence.
//                 E-commerce website the need for a phsical pressence.E-commerce websites have gained 
//                 immense popularity due to their conventional accessibility,and global reach they offer,
//             </p>
//             E-commerce website typically display products or services along with detailed  
//             descriptions ,images,pricesand and available validations Each product usually 
//             has its own dedicated page with relevent information.
//         </div>
//     </div>
//   )
// }

// export default DescriptionBox;


import React from 'react';
import './DescriptionBox.css';

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
          An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses can conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenient accessibility and the global reach they offer.
        </p>
        <p>
          Typically, they display products or services along with detailed descriptions, images, prices, and available variations. Each product usually has its own dedicated page with relevant information to help customers make informed decisions.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;