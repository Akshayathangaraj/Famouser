import React, { useEffect, useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ user }) => {

  const [lastLogin, setLastLogin] = useState("");

  // ✅ Fetch last login from localStorage
  useEffect(() => {
    const storedLogin = localStorage.getItem("lastLogin");
    setLastLogin(storedLogin);
  }, []);

  // ✅ Format date nicely
  const formatDateTime = (dateString) => {
    if (!dateString) return "First login";

    const date = new Date(dateString);
    const now = new Date();

    const isToday =
      date.toDateString() === now.toDateString();

    if (isToday) {
      return `Today, ${date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    const isYesterday =
      date.toDateString() === yesterday.toDateString();

    if (isYesterday) {
      return `Yesterday, ${date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }

    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="dashboard-page">

      {/* HERO */}
      <div className="dashboard-hero dashboard-hero-simple">
        <div className="hero-copy">
          <span className="hero-badge">Premium access</span>
          <h1>Welcome back, {user.name}</h1>
          <p>
            Here's your personalized dashboard for managing your profile and
            staying on top of your account details.
          </p>
        </div>
      </div>

      {/* GRID */}
      <section className="dashboard-grid">

        {/* PROFILE */}
        <div className="profile-panel card-glow">
          <div className="panel-header">
            <div>
              <h2>Your Profile</h2>
              <p className="panel-subtitle">Account details and access info</p>
            </div>
          </div>

          <div className="profile-content">
            <div className="profile-row">
              <span>Name</span>
              <strong>{user.name}</strong>
            </div>

            <div className="profile-row">
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>

            <div className="profile-row">
              <span>Status</span>
              <strong className="status-pill">Verified</strong>
            </div>
          </div>
        </div>

        {/* INSIGHTS */}
        <div className="insight-panel card-glow">
          <div className="panel-header">
            <div>
              <h2>Account insights</h2>
              <p className="panel-subtitle">
                Recent activity and session details
              </p>
            </div>
          </div>

          <div className="insight-grid">
            <div className="insight-card">
              <span>Last login</span>
              <strong>{formatDateTime(lastLogin)}</strong>
            </div>

            <div className="insight-card">
              <span>Membership</span>
              <strong>Gold tier</strong>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Dashboard;