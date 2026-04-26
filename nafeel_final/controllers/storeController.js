import Store from "../models/Store.js";
import Product from "../models/Product.js";

export const createStore = async (req, res) => {
  try {
    const store = await Store.create({
      ...req.body,
      ownerId: req.vendor.id,

      location: {
        address: req.body.location?.address || "",
      },
    });

    res.json(store);
  } catch (error) {
    console.error("Error creating store:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const getMyStore = async (req, res) => {
  try {
    const store = await Store.findOne({ ownerId: req.vendor.id });

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.json(store);
  } catch (error) {
    console.error("Error fetching my store:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.json(store);
  } catch (error) {
    console.error("Error fetching store:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const updateStore = async (req, res) => {
  try {
    const { id, ...updates } = req.body;

    const updatedStore = await Store.findByIdAndUpdate(
      id,
      {
        $set: {
          name: updates.name,
          category: updates.category,
          image: updates.image,
          deliveryTime: updates.deliveryTime,
          priceRange: updates.priceRange,
          "location.address": updates.location?.address || "",
        },
      },
      { new: true }
    );

    if (!updatedStore) {
      return res.status(404).json({ message: "Store not found" });
    }

    console.log("UPDATED STORE:", updatedStore);

    res.json(updatedStore);

  } catch (error) {
    console.error("Error updating store:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const toggleStore = async (req, res) => {
  try {
    const store = await Store.findById(req.body.id);

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    store.isOpen = !store.isOpen;
    await store.save();

    res.json(store);
  } catch (error) {
    console.error("Error toggling store:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find();

    const storesWithProducts = await Promise.all(
      stores.map(async (store) => {

        const products = await Product.find({
          storeId: store._id,
        });

        return {
          ...store.toObject(),
          products,
        };
      })
    );

    res.json(storesWithProducts);

  } catch (error) {
    console.error("Error fetching stores:", error);
    res.status(500).json({ message: "Error fetching stores" });
  }
};