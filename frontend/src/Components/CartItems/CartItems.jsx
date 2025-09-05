import React, { useContext, useState, useEffect } from 'react';
import './CartItem.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import Modal from 'react-modal'; // You'll need to install this: npm install react-modal

// Set Modal's app element (for accessibility)
Modal.setAppElement('#root');

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart, clearCart } = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState('');
  const [offers, setOffers] = useState([]);
  const [loadingOffers, setLoadingOffers] = useState(true);
  
  // New states for enhanced functionality
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isOrderSuccessModalOpen, setIsOrderSuccessModalOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Fetch offers from backend
  useEffect(() => {
    const authToken = localStorage.getItem('auth-token');
    if (!authToken) {
      console.warn('No auth token found');
      setLoadingOffers(false);
      return;
    }

    fetch('http://localhost:4000/offers', {
      headers: {
        'auth-token': authToken
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Offers response:', data);
        if (Array.isArray(data)) {
          setOffers(data);
        } else {
          console.warn('Offers response is not an array:', data);
          setOffers([]);
        }
        setLoadingOffers(false);
      })
      .catch((err) => {
        console.error('Failed to load offers', err);
        setOffers([]);
        setLoadingOffers(false);
      });
  }, []);
  
  // Calculate final amount with discount
  const subtotal = getTotalCartAmount();
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const finalAmount = subtotal - discountAmount;
  
  // Function to handle promo code application
  const handleApplyPromo = () => {
    // Reset previous promo status
    setPromoError('');
    
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }
    
    const authToken = localStorage.getItem('auth-token');
    if (!authToken) {
      setPromoError('You must be logged in to apply a promo code');
      return;
    }
    
    fetch('http://localhost:4000/validateoffer', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': authToken
      },
      body: JSON.stringify({ code: promoCode })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setAppliedDiscount(data.discount);
        setAppliedPromoCode(data.code);
        setPromoError('');
        setPromoCode(''); // Clear input field after successful application
      } else {
        setPromoError(data.message || 'Invalid promo code');
      }
    })
    .catch(err => {
      console.error('Error validating promo code:', err);
      setPromoError('An error occurred. Please try again.');
    });
  };
  
  // Function to prepare cart items for order
  const prepareCartItems = () => {
    // Check if all_product is loaded
    if (!all_product || all_product.length === 0) {
      console.warn("Product data not loaded yet");
      return [];
    }
    
    return all_product
      .filter(product => cartItems[product.id] > 0)
      .map(product => ({
        id: product.id,
        name: product.name,
        price: product.new_price,
        quantity: cartItems[product.id],
        image: product.image,
        itemTotal: product.new_price * cartItems[product.id]
      }));
  };
  
  // Function to open checkout modal
  const handleProceedToCheckout = () => {
    if (getTotalCartAmount() <= 0) {
      alert('Your cart is empty');
      return;
    }
    setIsCheckoutModalOpen(true);
  };
  
  // Function to place order
  const handlePlaceOrder = () => {
    if (!address.trim()) {
      alert('Please enter your shipping address');
      return;
    }
    
    // Check if we have products loaded
    if (!all_product || all_product.length === 0) {
      alert('Product data is still loading. Please try again in a moment.');
      return;
    }
    
    setIsProcessing(true);
    const products = prepareCartItems();
    
    // Debug log to check products
    console.log("Prepared cart items for order:", products);
    
    if (!products || products.length === 0) {
      alert('Cannot place order with empty cart');
      setIsProcessing(false);
      return;
    }
    
    const orderTotal = getTotalCartAmount();
    if (isNaN(orderTotal) || orderTotal <= 0) {
      alert('Error calculating order total. Please refresh the page and try again.');
      setIsProcessing(false);
      return;
    }
    
    const orderData = {
      address,
      products,
      orderTotal: subtotal,
      discountCode: appliedPromoCode,
      discountApplied: discountAmount,
      finalAmount: finalAmount || orderTotal // Fallback to orderTotal if finalAmount is NaN
    };
    
    console.log("Sending order data:", orderData);
    
    const authToken = localStorage.getItem('auth-token');
    
    fetch('http://localhost:4000/placeorder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': authToken
      },
      body: JSON.stringify(orderData)
    })
    .then(res => {
      console.log("Order response status:", res.status);
      return res.json().then(data => {
        return { status: res.status, data };
      });
    })
    .then(({ status, data }) => {
      setIsProcessing(false);
      console.log("Order response data:", data);
      
      if (data.success) {
        console.log("Order placed successfully with ID:", data.orderId);
        setOrderDetails({
          orderId: data.orderId,
          estimatedDelivery: new Date(data.estimatedDelivery).toLocaleDateString()
        });
        setIsCheckoutModalOpen(false);
        setIsOrderSuccessModalOpen(true);
        clearCart(); // Clear the cart after successful order
      } else {
        console.error("Failed to place order:", data.error || "Unknown error");
        alert(data.error || 'Failed to place order. Please try again.');
      }
    })
    .catch(err => {
      setIsProcessing(false);
      console.error('Error placing order:', err);
      alert('An error occurred while placing your order. Please try again.');
    });
  };
  
  // Function to copy promo code to input
  const applyOfferCode = (code) => {
    setPromoCode(code);
  };

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Qty</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product && all_product.length > 0 ? (
        all_product.map((e) => {
          if (cartItems[e.id] > 0) {
            return (
              <div className="cartitems-format cartitems-format-main" key={e.id}>
                <img src={e.image} alt="" className="carticon-product-icon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="cartitems-quantity">{cartItems[e.id]}</button>
                <p>${e.new_price * cartItems[e.id]}</p>
                <img
                  className="cartitems-remove-icon"
                  src={remove_icon}
                  onClick={() => removeFromCart(e.id)}
                  alt="remove"
                />
              </div>
            );
          }
          return null;
        })
      ) : (
        <div className="empty-cart-message">
          <p>Loading products or your cart is empty...</p>
        </div>
      )}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h2>Cart Summary</h2>
          <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>
          {appliedDiscount > 0 && (
            <>
              <div className="cartitems-total-item discount-row">
                <p>Discount ({appliedDiscount}%)</p>
                <p>-${discountAmount.toFixed(2)}</p>
              </div>
              <div className="cartitems-total-item promo-code-applied">
                <p>Promo: {appliedPromoCode}</p>
                <button className="remove-promo" onClick={() => {
                  setAppliedDiscount(0);
                  setAppliedPromoCode('');
                }}>✕</button>
              </div>
            </>
          )}
          <hr />
          <div className="cartitems-total-item">
            <p>Shipping</p>
            <p>Free</p>
          </div>
          <hr />
          <div className="cartitems-total-item">
            <h3>Total</h3>
            <h3>${finalAmount.toFixed(2)}</h3>
          </div>
          <button 
            className="checkout-btn" 
            onClick={handleProceedToCheckout}
            disabled={getTotalCartAmount() <= 0}
          >
            PROCEED TO CHECKOUT
          </button>

          <div className="cartitems-promocode">
            <p>Have a promo code?</p>
            <div className="cartitems-promobox">
              <input
                type="text"
                placeholder="Enter promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button onClick={handleApplyPromo}>Apply</button>
            </div>
            {promoError && <p className="promo-error">{promoError}</p>}
          </div>
        </div>

        {/* 🏷️ Offers Section */}
        <div className="cartitems-offers">
          <h3>Available Offers & Coupons</h3>
          {loadingOffers ? (
            <p>Loading offers...</p>
          ) : offers.length === 0 ? (
            <p>No offers available at the moment.</p>
          ) : (
            offers.map((offer, index) => (
              <div 
                key={index} 
                className="offer-card"
                onClick={() => applyOfferCode(offer.code)}
              >
                <h4>{offer.code}</h4>
                <p>Discount: {offer.discount}%</p>
                <button className="use-promo-btn">Click to Use</button>
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Checkout Modal */}
      <Modal
        isOpen={isCheckoutModalOpen}
        onRequestClose={() => setIsCheckoutModalOpen(false)}
        contentLabel="Checkout"
        className="checkout-modal"
        overlayClassName="modal-overlay"
      >
        <h2>Checkout</h2>
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <p>{prepareCartItems().length} items in your cart</p>
          <div className="checkout-details">
            <div className="checkout-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {appliedDiscount > 0 && (
              <div className="checkout-row discount">
                <span>Discount ({appliedPromoCode}):</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="checkout-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="checkout-row total">
              <span>Total:</span>
              <span>${finalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <div className="shipping-address">
          <h3>Shipping Address</h3>
          <textarea
            placeholder="Enter your full address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={4}
            required
          />
        </div>
        
        <div className="checkout-actions">
          <button className="cancel-btn" onClick={() => setIsCheckoutModalOpen(false)}>Cancel</button>
          <button 
            className="place-order-btn" 
            onClick={handlePlaceOrder}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </Modal>
      
      {/* Order Success Modal */}
      <Modal
        isOpen={isOrderSuccessModalOpen}
        onRequestClose={() => setIsOrderSuccessModalOpen(false)}
        contentLabel="Order Placed"
        className="success-modal"
        overlayClassName="modal-overlay"
      >
        <div className="success-content">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          {orderDetails && (
            <div className="order-details">
              <p>Order ID: <span>{orderDetails.orderId}</span></p>
              <p>Estimated Delivery: <span>{orderDetails.estimatedDelivery}</span></p>
            </div>
          )}
          <p className="thank-you">Thank you for shopping with us!</p>
          <button onClick={() => setIsOrderSuccessModalOpen(false)}>Continue Shopping</button>
        </div>
      </Modal>
    </div>
  );
};

export default CartItems;
