import React, { useState } from "react";
import API from "../services/api";

const StoreSettings = () => {
  const [open, setOpen] = useState(true);

  const toggle = async () => {
    await API.put("/store/toggle-open", { id: localStorage.getItem("storeId") });
    setOpen(!open);
  };

  return (
    <div>
      <h2>Store Settings</h2>
      <button onClick={toggle}>
        {open ? "Close Store" : "Open Store"}
      </button>
    </div>
  );
};

export default StoreSettings;