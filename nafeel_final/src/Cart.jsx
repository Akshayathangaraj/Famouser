import React from 'react';
import './Cart.css';

const Cart = ({
  hotel,
  cartItems = {},
  user,
  onBack,
  onCheckout,
  onRemoveItem,
  onUpdateQuantity
}) => {

  // ✅ Always ensure store exists
  const store = hotel;

  const items = Object.values(cartItems || {});

  const subtotal = items.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const delivery = items.length > 0 ? 50 : 0;
  const total = subtotal + tax + delivery;

  // ✅ If no store → block UI (correct UX)
  if (!store) {
    return (
      <div className="cart-page">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="empty-cart">
          <p>No store selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <button className="back-btn" onClick={onBack}>
        ← Back to Menu
      </button>

      <div className="cart-container">

        {/* LEFT SIDE */}
        <div className="cart-main">

          <div className="cart-header">
            <h1>Your Cart</h1>
            <p>{store.name}</p>
          </div>

          {items.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty</p>
              <button className="continue-btn" onClick={onBack}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-items">

              {items.map(item => {
                const itemId = item._id || item.id;

                return (
                  <div key={itemId} className="cart-item">

                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p>₹{item.price}</p>
                    </div>

                    <div className="quantity-control">

                      <button
                        onClick={() =>
                          item.quantity > 1
                            ? onUpdateQuantity(itemId, item.quantity - 1)
                            : onRemoveItem(itemId)
                        }
                        className="qty-btn"
                      >
                        −
                      </button>

                      <span className="qty">{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(itemId, item.quantity + 1)
                        }
                        className="qty-btn"
                      >
                        +
                      </button>

                    </div>

                    <div className="item-total">
                      ₹{item.price * item.quantity}
                    </div>

                    <button
                      onClick={() => onRemoveItem(itemId)}
                      className="remove-btn"
                    >
                      ✕
                    </button>

                  </div>
                );
              })}

            </div>
          )}

        </div>

        {/* RIGHT SIDE */}
        {items.length > 0 && (
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>₹{tax}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>₹{delivery}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* ✅ IMPORTANT FIX */}
            <button
              className="checkout-btn"
              onClick={() => onCheckout(total, store)}
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;