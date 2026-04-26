import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Orders.css';

const Orders = ({ user, onBack, onLoginRequired }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

const fetchOrders = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5001/api/orders/user/${user.email}`
    );

    setOrders(response.data);
  } catch (error) {
    console.error("Error fetching orders:", error);
    setOrders([]);
  }
};

  // If user is not logged in, show login prompt
  if (!user) {
    return (
      <div className="orders-page">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="login-required">
          <div className="login-icon">🔒</div>
          <h1>Please Login</h1>
          <p>You must be logged in to view your orders.</p>
          <button className="login-btn" onClick={onLoginRequired}>Login Now</button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="error-msg">{error}</div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>

      <div className="orders-container">
        <h1>Your Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <p>You haven't placed any orders yet.</p>
            <button onClick={onBack}>Start Ordering</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>{order.storeName}</h3>
                    <p className="order-id">Order ID: {order.orderId}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="order-status">
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.itemId} className="order-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-quantity">x{item.quantity}</span>
                      <span className="item-price">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{order.subtotal}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (5%):</span>
                    <span>₹{order.tax}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery:</span>
                    <span>₹{order.delivery}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{order.total}</span>
                  </div>
                  <div className="summary-row">
                    <span>Payment:</span>
                    <span>{order.paymentMethod}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;