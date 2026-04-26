import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StoreMenu.css"; // you can rename later

const StoreMenu = ({
  store,
  onBack,
  onAddToCart,
  onViewCart,
  cartCount,
  user,
  cartItems,
}) => {

  console.log("USER:", user);

  const [items, setItems] = useState([]);

  // 🔥 FETCH PRODUCTS
  useEffect(() => {
    if (store?._id) {
      fetchProducts();
    }
  }, [store]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5001/api/product/store/${store._id}`
      );
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleAddToCart = (item) => {
    if (!user) {
      alert("Please login to add items to cart");
      return;
    }
    onAddToCart(item);
  };

  return (
    <div className="hotel-menu-page">

      <button className="back-btn" onClick={onBack}>
        ← Back to Explore
      </button>

      {/* HEADER */}
      <div className="menu-header">
        <div className="menu-hero">
          <img
            src={store.image || "https://dummyimage.com/100x100"} // ✅ FIXED IMAGE
            alt=""
            className="hotel-img"
          />
          <div>
            <h1>{store.name}</h1>
            <p>
              {store.category || "Store"} •{" "}
              {store.location?.address || "Nearby"} {/* ✅ FIX */}
            </p>
            <div className="menu-rating">
              ⭐ {store.ratings?.average || 4.2}
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="menu-container">
        <h2>Available Products</h2>

        {items.length === 0 ? (
          <p className="no-items">No products available</p>
        ) : (
          <div className="menu-grid">

            {items.map((item) => (
              <div key={item._id} className="menu-item-card">

                {/* IMAGE */}
                <div className="item-image">
                  <img
                    src={item.image || "https://dummyimage.com/150x150"} // ✅ FIXED
                    alt=""
                  />
                </div>

                {/* CONTENT */}
                <div className="item-content">
                  <h3>{item.name}</h3>

                  <div className="item-footer">
                    <span className="price">₹{item.price}</span>

                    <button
                      className={`add-to-cart-btn ${!user ? "disabled" : ""}`}
                      onClick={() => handleAddToCart(item)}
                      disabled={!user}
                    >
                      {user ? "+ Add" : "Login to Order"}
                    </button>
                  </div>

                  {cartItems[item._id] && (
                    <div className="cart-badge">
                      {cartItems[item._id].quantity} in cart
                    </div>
                  )}
                </div>

              </div>
            ))}

          </div>
        )}
      </div>

      {/* FLOATING CART */}
      {user && cartCount > 0 && (
        <button className="floating-cart-btn" onClick={onViewCart}>
          🛒 View Cart ({cartCount})
        </button>
      )}
    </div>
  );
};

export default StoreMenu;