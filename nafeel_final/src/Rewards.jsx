import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Rewards.css';

const Rewards = ({ user, onBack }) => {
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/rewards/${user.email}`);
      setRewards(response.data);
    } catch (error) {
      console.error('Error fetching rewards:', error);
      setError('Failed to load rewards');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rewards-page">
        <div className="loading">Loading your rewards...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rewards-page">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="error-msg">{error}</div>
      </div>
    );
  }

  return (
    <div className="rewards-page">
      <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>

      <div className="rewards-container">
        <h1>🎁 My Rewards</h1>

        <div className="rewards-overview">
          <div className="points-card">
            <div className="points-header">
              <h2>Total Points Earned</h2>
              <span className="points-value">{rewards.totalPoints}</span>
            </div>
          </div>

          <div className="points-card">
            <div className="points-header">
              <h2>Available Points</h2>
              <span className="points-value available">{rewards.availablePoints}</span>
            </div>
            <p className="points-info">
              {rewards.availablePoints >= 1000
                ? `You can redeem ${Math.floor(rewards.availablePoints / 1000) * 1000} points for ₹${Math.floor(rewards.availablePoints / 1000) * 50} discount`
                : `Earn ${1000 - rewards.availablePoints} more points to redeem for ₹50 discount`
              }
            </p>
          </div>

          <div className="points-card">
            <div className="points-header">
              <h2>Points Redeemed</h2>
              <span className="points-value redeemed">{rewards.redeemedPoints}</span>
            </div>
          </div>
        </div>

        <div className="how-it-works">
          <h3>How Reward Points Work</h3>
          <div className="rules-grid">
            <div className="rule-card">
              <div className="rule-icon">🛒</div>
              <h4>Earn Points</h4>
              <p>Get 10 points for every order</p>
            </div>
            <div className="rule-card">
              <div className="rule-icon">🎉</div>
              <h4>Bonus Points</h4>
              <p>Extra 20 points for orders above ₹500</p>
            </div>
            <div className="rule-card">
              <div className="rule-icon">💰</div>
              <h4>Redeem Points</h4>
              <p>Use 1000 points for ₹50 discount</p>
            </div>
            <div className="rule-card">
              <div className="rule-icon">⏰</div>
              <h4>Never Expires</h4>
              <p>Your points stay valid forever</p>
            </div>
          </div>
        </div>

        <div className="transactions-section">
          <h3>Transaction History</h3>
          {rewards.transactions.length === 0 ? (
            <div className="no-transactions">
              <p>No transactions yet. Start ordering to earn points!</p>
            </div>
          ) : (
            <div className="transactions-list">
              {rewards.transactions
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((transaction, index) => (
                  <div key={index} className={`transaction-item ${transaction.type}`}>
                    <div className="transaction-icon">
                      {transaction.type === 'earned' ? '➕' : '➖'}
                    </div>
                    <div className="transaction-details">
                      <p className="transaction-desc">{transaction.description}</p>
                      <p className="transaction-date">
                        {new Date(transaction.date).toLocaleDateString()} at{' '}
                        {new Date(transaction.date).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="transaction-points">
                      <span className={`points ${transaction.type}`}>
                        {transaction.type === 'earned' ? '+' : '-'}{transaction.points}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Rewards;