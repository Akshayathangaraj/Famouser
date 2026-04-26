import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Vendor.css";

const Vendor = ({ onBack }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("orders");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentStoreId, setCurrentStoreId] = useState(
    localStorage.getItem("storeId") || ""
  );

  const [storeData, setStoreData] = useState({
    _id: "",
    name: "",
    category: "",
    location: "",
    image: "",
    deliveryTime: "",
  });

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
  });

  const token = localStorage.getItem("vendorToken");

  // ================= FETCH STORE =================
  const fetchStore = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5001/api/store/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const resolvedStoreId = res.data._id;
      setCurrentStoreId(resolvedStoreId);
      localStorage.setItem("storeId", resolvedStoreId);

      setStoreData({
        ...res.data,
        location: res.data.location || { address: "" },
      });

      return resolvedStoreId;
    } catch (err) {
      console.error("Error fetching store:", err);
      setError(err.response?.data?.message || "Failed to load store");
      return null;
    }
  };
  const storeId = localStorage.getItem("storeId");
const updateStore = async () => {
  try {
    const token = localStorage.getItem("vendorToken");
    const storeId = localStorage.getItem("storeId"); // ✅ MUST

    if (!storeId) {
      alert("Store ID missing. Please login again.");
      return;
    }

    const payload = {
      id: storeId, // ✅ CRITICAL FIX
      name: storeData.name || "",
      category: storeData.category || "",
      image: storeData.image || "",
      deliveryTime: storeData.deliveryTime || "",
      priceRange: storeData.priceRange || "",
      location: {
        address: storeData.location?.address || "",
      },
    };

    console.log("SENDING DATA:", payload);

    const res = await axios.put(
      "http://localhost:5001/api/store/update",
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("RESPONSE:", res.data);

    alert("Store updated successfully!");

    fetchStore();

  } catch (err) {
    console.error("UPDATE ERROR:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed to update store");
  }
};
  useEffect(() => {
    if (!token) return;

    const loadDashboard = async () => {
      try {
        const storeRes = await axios.get("http://localhost:5001/api/store/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const resolvedStoreId = storeRes.data._id;
        setCurrentStoreId(resolvedStoreId);
        localStorage.setItem("storeId", resolvedStoreId);
        setStoreData({
          ...storeRes.data,
          location: storeRes.data.location || { address: "" },
        });

        const ordersRes = await axios.get(
          `http://localhost:5001/api/orders/store/${resolvedStoreId}`
        );
        setOrders(ordersRes.data);
      } catch (err) {
        console.error("Error loading vendor dashboard:", err);
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [token]);

  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5001/api/orders/${orderId}/status`,
        { status }
      );

      setOrders((prev) =>
        prev.map((o) => (o.orderId === orderId ? res.data.order : o))
      );
    } catch {
      alert("Failed to update status");
    }
  };

  // ================= PRODUCTS =================
  const fetchProducts = async () => {
    if (!currentStoreId) return;

    const res = await axios.get(
      `http://localhost:5001/api/product/store/${currentStoreId}`
    );
    setProducts(res.data);
  };

  const addProduct = async () => {
    if (!form.name || !form.price || !form.image) {
      return alert("Fill all fields");
    }

    await axios.post("http://localhost:5001/api/product/add", {
      ...form,
      storeId: currentStoreId,
    });

    setForm({ name: "", price: "", image: "" });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5001/api/product/delete/${id}`);
    fetchProducts();
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.clear();
    onBack();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "placed": return "#ffa500";
      case "preparing": return "#007bff";
      case "ready": return "#28a745";
      case "delivered": return "#6c757d";
      default: return "#999";
    }
  };

  if (!token) return <div className="error">Please login as vendor</div>;
  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

return (
  <div className="vendor-container">

    {/* HEADER */}
    <div className="vendor-header">
      <div>
        <h2>🏪 Vendor Dashboard</h2>
        <p className="subtitle">Manage your store, products & orders</p>
      </div>
    </div>

    {/* TABS */}
    <div className="tabs">
      <button
        className={activeTab === "settings" ? "active" : ""}
        onClick={() => {
          setActiveTab("settings");
          fetchStore();
        }}
      >
        ⚙️ Settings
      </button>

      <button
        className={activeTab === "orders" ? "active" : ""}
        onClick={() => setActiveTab("orders")}
      >
        📦 Orders
      </button>

      <button
        className={activeTab === "products" ? "active" : ""}
        onClick={() => {
          setActiveTab("products");
          fetchProducts();
        }}
      >
        🛍 Products
      </button>
    </div>

    {/* SETTINGS */}
    {activeTab === "settings" && (
      <div className="card settings-card">
        <h3>Store Settings</h3>

        <div className="form-grid">
          <input
            placeholder="Store Name"
            value={storeData.name}
            onChange={(e) =>
              setStoreData({ ...storeData, name: e.target.value })
            }
          />

          <input
            placeholder="Category"
            value={storeData.category}
            onChange={(e) =>
              setStoreData({ ...storeData, category: e.target.value })
            }
          />

          <input
            placeholder="Location"
            value={storeData.location?.address || ""}
            onChange={(e) =>
              setStoreData({
                ...storeData,
                location: {
                  ...storeData.location,
                  address: e.target.value,
                },
              })
            }
          />

          <input
            placeholder="Image URL"
            value={storeData.image}
            onChange={(e) =>
              setStoreData({ ...storeData, image: e.target.value })
            }
          />

          <input
            placeholder="Delivery Time"
            value={storeData.deliveryTime}
            onChange={(e) =>
              setStoreData({ ...storeData, deliveryTime: e.target.value })
            }
          />
        </div>

        <button className="primary-btn" onClick={updateStore}>
          💾 Save Changes
        </button>
      </div>
    )}

    {/* ORDERS */}
    {activeTab === "orders" && (
      <div className="orders-grid">
        {orders.length === 0 ? (
          <p className="empty-text">No orders yet</p>
        ) : (
          orders.map((order) => (
            <div key={order.orderId} className="order-card">
              <div className="order-header">
                <h3>#{order.orderId}</h3>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>

              <p>👤 {order.userEmail}</p>
              <p>💰 ₹{order.total}</p>

              <div className="actions">
                {order.status === "placed" && (
                  <button onClick={() => updateOrderStatus(order.orderId, "preparing")}>
                    Accept
                  </button>
                )}

                {order.status === "preparing" && (
                  <button onClick={() => updateOrderStatus(order.orderId, "ready")}>
                    Ready
                  </button>
                )}

                {order.status === "ready" && (
                  <button onClick={() => updateOrderStatus(order.orderId, "delivered")}>
                    Complete
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    )}

    {/* ✅ PRODUCTS (FIXED POSITION) */}
    {activeTab === "products" && (
      <div className="products-section">

        <div className="add-product-card">
          <h3>Add Product</h3>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <button className="add-btn" onClick={addProduct}>
            Add Product
          </button>
        </div>

        <div className="product-grid">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              <div className="product-image">
                <img src={p.image} alt="" />
                <span className="price-badge">₹{p.price}</span>
              </div>

              <div className="product-info">
                <h4>{p.name}</h4>
                <button onClick={() => deleteProduct(p._id)}>🗑</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    )}

  </div>
);
}
export default Vendor;
