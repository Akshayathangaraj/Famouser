import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
    unique: true,
  },
  totalPoints: {
    type: Number,
    default: 0,
  },
  redeemedPoints: {
    type: Number,
    default: 0,
  },
  availablePoints: {
    type: Number,
    default: 0,
  },
  transactions: [{
    type: {
      type: String,
      enum: ['earned', 'redeemed'],
      required: true,
    },
    points: {
      type: Number,
      required: true,
    },
    orderId: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
});

export default mongoose.model('Reward', rewardSchema);