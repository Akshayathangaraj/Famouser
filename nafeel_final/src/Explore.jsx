import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Explore.css";

const Explore = ({ onSelectStore  }) => {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/store/all");
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    }
  };

  return (
    <div className="explore-page">

      <div className="explore-header">
        <h1>Explore Stores</h1>
        <p>Discover stores and their products</p>
      </div>

      <div className="store-grid">
        {stores.map((store) => (
          <div
            key={store._id}
            className="store-card"
            onClick={() => onSelectStore(store)}
          >
            {/* STORE IMAGE */}
            <div className="store-image">
              <img
                src={store.image || "https://dummyimage.com/300x200"}
                alt={store.name}
              />
            </div>
          <div className="store-info">
  <div className="store-header">
    <h2>{store.name}</h2>

    <span className={`status ${store.isOpen ? "open" : "closed"}`}>
      {store.isOpen ? "Open" : "Closed"}
    </span>
  </div>

  <p className="category">
    {store.category || "General Store"} • {store.priceRange || "₹₹"}
  </p>

  <div className="meta">
    <span>⭐ {store.ratings?.average || 4.2}</span>
    <span>📍 {store.location?.address || "Nearby"}</span>
    <span>⏱️ {store.deliveryTime || "20-30 mins"}</span>
  </div>

  {/* 🔥 PRODUCT NAMES */}
  <div className="top-items">
    {store.products && store.products.length > 0 && (
  store.products.slice(0, 2).map((p) => (
    <span key={p._id}>{p.name}</span>
  ))
)}
  </div>

  {/* 🔥 PRODUCTS PREVIEW */}
  <div className="product-preview">
    {store.products?.slice(0, 3).map((p) => (
      <div key={p._id} className="preview-item">
        <img src={p.image || "https://dummyimage.com/80x80"} alt="" />
      </div>
    ))}
  </div>

  {/* 🔥 FOOTER */}
  <div className="store-footer">
    <span className="product-count">
      {store.products?.length || 0} items
    </span>

    <button
      className="view-btn"
      onClick={(e) => {
        e.stopPropagation();
        onSelectStore(store);
      }}
    >
      View Products →
    </button>
  </div>
</div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Explore;