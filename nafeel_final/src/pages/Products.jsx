import React, { useEffect, useState } from "react";
import API from "../services/api";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "" });

  const storeId = localStorage.getItem("storeId");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get(`/product/store/${storeId}`);
    setProducts(res.data);
  };

  const addProduct = async () => {
    await API.post("/product/add", { ...form, storeId });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await API.delete(`/product/delete/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <h2>Products</h2>

      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Price" onChange={e => setForm({...form,price:e.target.value})}/>
      <button onClick={addProduct}>Add</button>

      {products.map(p => (
        <div key={p._id}>
          {p.name} - ₹{p.price}
          <button onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Products;