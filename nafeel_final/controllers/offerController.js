import Offer from "../models/Offer.js";

export const createOffer = async (req, res) => {
  const offer = await Offer.create(req.body);
  res.json(offer);
};

export const getOffers = async (req, res) => {
  const offers = await Offer.find({ storeId: req.params.storeId });
  res.json(offers);
};