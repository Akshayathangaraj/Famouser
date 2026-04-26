import React, { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    orders: 0,
    revenue: 0,
    products: 0,
  });

  const storeId = localStorage.getItem("storeId");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const orders = await API.get(`/orders/store/${storeId}`);
    const products = await API.get(`/product/store/${storeId}`);

    const revenue = orders.data.reduce((acc, o) => acc + o.total, 0);

    setStats({
      orders: orders.data.length,
      revenue,
      products: products.data.length,
    });
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="cards">
        <div>Total Orders: {stats.orders}</div>
        <div>Total Revenue: ₹{stats.revenue}</div>
        <div>Products: {stats.products}</div>
      </div>
    </div>
  );
};

export default Dashboard;