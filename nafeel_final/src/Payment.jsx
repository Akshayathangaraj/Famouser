import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Payment.css';


const Payment = ({ store, total, cartItems, user, onBack, onPaymentSuccess, onBackToHome }) => {
  if (!store) {
  return (
    <div className="payment-page">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="empty-cart">
        <p>No store selected</p>
      </div>
    </div>
  );
}
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardData, setCardData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [upiId, setUpiId] = useState('')
  const [selectedBank, setSelectedBank] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [userRewards, setUserRewards] = useState(null)
  const [useRewardPoints, setUseRewardPoints] = useState(false)
  const [pointsToRedeem, setPointsToRedeem] = useState(0)
  const [discountAmount, setDiscountAmount] = useState(0)

  useEffect(() => {
  if (user?.email) {
    fetchUserRewards();
  }
}, [user]);

  const fetchUserRewards = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/rewards/${user?.email}`);
      setUserRewards(response.data);
    } catch (error) {
      console.error('Error fetching rewards:', error);
    }
  };

  const handleRewardToggle = (checked) => {
    setUseRewardPoints(checked);
    if (checked) {
      const maxRedeemable = Math.floor(userRewards.availablePoints / 1000) * 1000;
      setPointsToRedeem(maxRedeemable);
      setDiscountAmount((maxRedeemable / 1000) * 50);
    } else {
      setPointsToRedeem(0);
      setDiscountAmount(0);
    }
  };

  const calculateRewardPoints = (orderTotal) => {
    let points = 10; // Base points
    const extraPoints = Math.floor(orderTotal / 500) * 20; // 20 points for every ₹500
    points += extraPoints;
    return points;
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      if (!cardData.name.trim()) return 'Please enter cardholder name';
      if (!cardData.cardNumber || cardData.cardNumber.length !== 16) return 'Please enter valid 16-digit card number';
      if (!cardData.expiry || cardData.expiry.length !== 5) return 'Please enter valid expiry date (MM/YY)';
      if (!cardData.cvv || cardData.cvv.length !== 3) return 'Please enter valid 3-digit CVV';
    } else if (paymentMethod === 'upi') {
      if (!upiId.trim()) return 'Please enter your UPI ID';
      const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
      if (!upiRegex.test(upiId)) return 'Please enter valid UPI ID (e.g., yourname@upi)';
    } else if (paymentMethod === 'netbanking') {
      if (!selectedBank || selectedBank === 'Select your bank') return 'Please select a bank';
    }
    return '';
  };

// ONLY showing corrected parts — rest remains SAME

const handlePayment = async (e) => {
  e.preventDefault();
  setError('');

  if (!user?.email) {
    setError("User not logged in");
    return;
  }

  const validationError = validatePayment();
  if (validationError) {
    setError(validationError);
    return;
  }

  setLoading(true);

  try {
    const newOrderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    const items = Object.values(cartItems).map(item => ({
      itemId: item._id || item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));
    
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const delivery = 50;
    let orderTotal = subtotal + tax + delivery;

    if (useRewardPoints && discountAmount > 0 && userRewards) {
      orderTotal -= discountAmount;

      await axios.post('http://localhost:5001/api/rewards/redeem-points', {
        userEmail: user.email,
        pointsToRedeem,
      });
    }

    const orderData = {
      userEmail: user.email,
      storeId: store._id,
      storeName: store.name,
      items,
      subtotal,
      tax,
      delivery,
      total: orderTotal,
      orderId: newOrderId,
      paymentMethod,
      discountApplied: discountAmount,
      pointsRedeemed: pointsToRedeem,
      paymentStatus: "paid",
    };
    console.log("ORDER DATA:", orderData);
    await axios.post('http://localhost:5001/api/orders/save', orderData);

    const earnedPoints = calculateRewardPoints(orderTotal);

    await axios.post('http://localhost:5001/api/rewards/add-points', {
      userEmail: user.email,
      points: earnedPoints,
      orderId: newOrderId,
      orderTotal,
    });

    setOrderId(newOrderId);
    setOrderPlaced(true);

    onPaymentSuccess({
      orderId: newOrderId,
      amount: orderTotal,
      store: store.name,
      timestamp: new Date().toLocaleString(),
      userEmail: user.email,
    });

  } catch (error) {
    console.error('Error saving order:', error);
    setError('Failed to place order. Please try again.');
  } finally {
    setLoading(false);
  }
};

  if (orderPlaced) {
    return (
      <div className="payment-page">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <div className="order-details">
            <div className="detail-row">
              <span>Order ID:</span>
              <strong>{orderId}</strong>
            </div>
            <div className="detail-row">
              <span>Amount Paid:</span>
              <strong>₹{total}</strong>
            </div>
            <div className="detail-row">
              <span>Store:</span>
              <strong>{store.name}</strong>
            </div>
            <div className="detail-row">
              <span>User Email:</span>
              <strong>{user?.email}</strong>
            </div>
          </div>
          <p className="confirmation-msg">Your order will be ready in 30-45 minutes. We'll send you updates on your email.</p>
          <button className="home-btn" onClick={onBackToHome}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <button className="back-btn" onClick={onBack}>← Back to Cart</button>

      <div className="payment-container">
        <div className="payment-form-section">
          <div className="form-header">
            <h1>Checkout</h1>
            <p>Complete your payment to place the order</p>
          </div>

          <form className="payment-form" onSubmit={handlePayment}>
            {error && <div className="error-alert">{error}</div>}

            {/* Rewards Section */}
            {userRewards && (
              <div className="rewards-section">
                <div className="rewards-header">
                  <h3>🎁 Reward Points</h3>
                  <div className="points-display">
                    <span className="available-points">Available: {userRewards.availablePoints} points</span>
                    {userRewards.availablePoints >= 1000 && (
                      <span className="redeem-info"> (₹{(Math.floor(userRewards.availablePoints / 1000) * 50)} discount available)</span>
                    )}
                  </div>
                </div>

                {userRewards.availablePoints >= 1000 && (
                  <div className="reward-toggle">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={useRewardPoints}
                        onChange={(e) => handleRewardToggle(e.target.checked)}
                      />
                      <span>Use reward points for discount</span>
                    </label>
                    {useRewardPoints && (
                      <div className="discount-preview">
                        <p>Using {pointsToRedeem} points for ₹{discountAmount} discount</p>
                        <p className="final-amount">Final Amount: ₹{total - discountAmount}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="earn-points">
                  <p>💰 Earn {calculateRewardPoints(total)} points with this order!</p>
                  {total > 500 && <p className="bonus">🎉 Bonus 20 extra points for orders above ₹500!</p>}
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Payment Method</label>
              <div className="payment-methods">
                {['card', 'upi', 'netbanking'].map(method => (
                  <label key={method} className="method-option">
                    <input 
                      type="radio" 
                      name="method" 
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>{method === 'card' ? '💳 Debit/Credit Card' : method === 'upi' ? '📱 UPI' : '🏦 Net Banking'}</span>
                  </label>
                ))}
              </div>
            </div>

            {paymentMethod === 'card' && (
              <div className="card-form">
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={cardData.name}
                    onChange={handleCardChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardData.cardNumber}
                    onChange={handleCardChange}
                    maxLength="16"
                    required
                  />
                  <small>Enter 16-digit card number</small>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={cardData.expiry}
                      onChange={handleCardChange}
                      maxLength="5"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      placeholder="123"
                      value={cardData.cvv}
                      onChange={handleCardChange}
                      maxLength="3"
                      required
                    />
                  </div>
                </div>

                <div className="test-card-info">
                  <strong>Test Card Details:</strong>
                  <p>Card: 4532123456789010</p>
                  <p>Expiry: 12/25</p>
                  <p>CVV: 123</p>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="form-group">
                <label>UPI ID</label>
                <input
                  type="text"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  required
                />
                <small>Enter your UPI ID (e.g., yourname@upi)</small>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="form-group">
                <label>Select Bank</label>
                <select 
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  required
                >
                  <option>Select your bank</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>SBI Bank</option>
                </select>
              </div>
            )}

            <button type="submit" className="pay-btn" disabled={loading}>
              {loading ? 'Processing...' : `Pay ₹${total}`}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-item">
            <span>{store?.name || "Store"}</span>
            <span>₹{total}</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-total">
            <span>Total Amount</span>
            <span>₹{total}</span>
          </div>
          <p className="secure-msg">🔒 Your payment is 100% secure with SSL encryption</p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
