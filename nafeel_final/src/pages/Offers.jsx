import React, { useEffect, useState } from "react";
import API from "../services/api";

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [discount, setDiscount] = useState("");

  const storeId = localStorage.getItem("storeId");

  const fetchOffers = async () => {
    const res = await API.get(`/offers/${storeId}`);
    setOffers(res.data);
  };

  const createOffer = async () => {
    await API.post("/offers/create", {
      storeId,
      discount,
      type: "percentage",
    });
    fetchOffers();
  };

  return (
    <div>
      <h2>Offers</h2>

      <input onChange={e => setDiscount(e.target.value)} placeholder="Discount"/>
      <button onClick={createOffer}>Create</button>

      {offers.map(o => (
        <div key={o._id}>{o.discount}%</div>
      ))}
    </div>
  );
};

export default Offers;