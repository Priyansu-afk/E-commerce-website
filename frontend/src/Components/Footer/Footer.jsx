// import React from 'react'
// import footer_logo from '../Assets/logo_big.png'; // Adjust the path as necessary
// import './Footer.css'; // Assuming you have a CSS file for styling
// import instagram_icon from '../Assets/instagram_icon.png'; // Adjust the path as necessary
// import pintester_icon from '../Assets/pintester_icon.png'; // Adjust the path as necessaryimp
// import whattsap_icon from '../Assets/whatsapp_icon.png'; // Adjust the path as necessary
//  const Footer = () => {
//   return (
//     <div className="footer">
//           <div className="footer-logo">
//             <img src={footer_logo} alt=""></img>
//             <p>SHOPPER</p>
//           </div>
//           <ul className="footer-links">
//             <li>Company</li>
//             <li>Products</li>
//             <li>Offices</li>
//             <li>About</li>
//             <li>Contact</li>
//           </ul>
//           <div className="footer-social-icon">
//             <div className="footer-icons-container">
//                 <img src={instagram_icon} alt="Instagram" />
//             </div>
//               <div className="footer-icons-container">
//                 <img src={pintester_icon} alt="Instagram" />
//             </div>
//               <div className="footer-icons-container">
//                 <img src={whattsap_icon} alt="Instagram" />
//             </div>
//           </div>
//           <div className="footer-copyright">
//             <hr/>
//             <p>Copyright@2025 -All Right Reserved</p>
//           </div>
//     </div>
//   )
// }

// export default Footer;

import React from 'react';
import { Link } from 'react-router-dom';
import footer_logo from '../Assets/logo_big.png';
import instagram_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whattsap_icon from '../Assets/whatsapp_icon.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Logo and Tagline */}
        <div className="footer-brand">
          <img src={footer_logo} alt="ModeMart Logo" />
          <p className="brand-name">ModeMart</p>
          <p className="brand-tagline">Where style meets simplicity.</p>
        </div>

        {/* Useful Links */}
        <div className="footer-column">
          <h3>Company</h3>
          <Link to="/">Home</Link>
          <Link to="/Womens">Women</Link>
          <Link to="/mens">Men</Link>
          <Link to="/Kids">Kids</Link>
        </div>

        <div className="footer-column">
          <h3>Help</h3>
          <Link to="/Contact">Contact Us</Link>
          <Link to="/FAQ">FAQs</Link>
          <Link to="/Support">Support</Link>
        </div>

        <div className="footer-column">
          <h3>Legal</h3>
          <Link to="/Terms">Terms of Service</Link>
          <Link to="/Privacy">Privacy Policy</Link>
          <Link to="/Returns">Return Policy</Link>
        </div>

        {/* Newsletter */}
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p>Stay updated with our latest deals</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="footer-bottom">
        <div className="footer-social">
          <img src={instagram_icon} alt="Instagram" />
          <img src={pintester_icon} alt="Pinterest" />
          <img src={whattsap_icon} alt="WhatsApp" />
        </div>
        <p>© 2025 ModeMart. Crafted with 💙 in India.</p>
        <button className="back-to-top">↑ Back to Top</button>
      </div>
    </footer>
  );
};

export default Footer;
