import express from 'express';
import Reward from '../models/Reward.js';

const router = express.Router();

router.get('/:userEmail', async (req, res) => {
  try {
    const { userEmail } = req.params;
    let reward = await Reward.findOne({ userEmail });

    if (!reward) {
      reward = new Reward({ userEmail });
      await reward.save();
    }

    res.json(reward);
  } catch (error) {
    console.error('Error fetching rewards:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/add-points', async (req, res) => {
  try {
    const { userEmail, points, orderId, orderTotal } = req.body;

    let reward = await Reward.findOne({ userEmail });
    if (!reward) {
      reward = new Reward({ userEmail });
    }

    reward.totalPoints += points;
    reward.availablePoints += points;

    reward.transactions.push({
      type: 'earned',
      points,
      orderId,
      description: `Earned ${points} points for order ₹${orderTotal}`,
    });

    await reward.save();
    res.json({ message: 'Points added successfully', reward });
  } catch (error) {
    console.error('Error adding points:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Redeem reward points
router.post('/redeem-points', async (req, res) => {
  try {
    const { userEmail, pointsToRedeem } = req.body;

    const reward = await Reward.findOne({ userEmail });
    if (!reward) {
      return res.status(404).json({ message: 'Reward account not found' });
    }

    if (reward.availablePoints < pointsToRedeem) {
      return res.status(400).json({ message: 'Insufficient points' });
    }

    reward.availablePoints -= pointsToRedeem;
    reward.redeemedPoints += pointsToRedeem;

    reward.transactions.push({
      type: 'redeemed',
      points: pointsToRedeem,
      description: `Redeemed ${pointsToRedeem} points for ₹${(pointsToRedeem / 1000) * 50} discount`,
    });

    await reward.save();
    res.json({
      message: 'Points redeemed successfully',
      reward,
      discountAmount: (pointsToRedeem / 1000) * 50
    });
  } catch (error) {
    console.error('Error redeeming points:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;