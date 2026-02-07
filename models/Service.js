import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  benefits: [{
    type: String
  }],
  image: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    enum: ['therapy', 'treatment', 'consultation', 'wellness'],
    default: 'therapy'
  },
  duration: {
    type: String,
    default: ''
  },
  price: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const Service = mongoose.model('Service', serviceSchema);

export default Service;

