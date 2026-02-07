import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  phone: {
    type: String,
    default: ''
  },
  subject: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['contact', 'consultation'],
    default: 'contact'
  },
  status: {
    type: String,
    enum: ['pending', 'responded', 'archived'],
    default: 'pending'
  },
  preferredTime: {
    type: String,
    default: ''
  },
  issue: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;

