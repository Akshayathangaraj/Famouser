import React, { useEffect, useState } from "react";
import API from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const storeId = localStorage.getItem("storeId");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await API.get(`/orders/store/${storeId}`);
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <h2>Orders</h2>

      {orders.map(o => (
        <div key={o._id}>
          <h4>{o.orderId}</h4>
          <p>Status: {o.status}</p>

          <button onClick={() => updateStatus(o.orderId, "preparing")}>Accept</button>
          <button onClick={() => updateStatus(o.orderId, "ready")}>Ready</button>
          <button onClick={() => updateStatus(o.orderId, "delivered")}>Complete</button>
        </div>
      ))}
    </div>
  );
};

export default Orders;