import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  clinicName: {
    type: String,
    default: 'Svadha Ayurvedic Clinic'
  },
  address: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    default: ''
  },
  heroTitle: {
    type: String,
    default: 'Welcome to Svadha Ayurvedic Clinic'
  },
  heroSubtitle: {
    type: String,
    default: 'Experience the healing power of Ayurveda'
  },
  heroImage: {
    type: String,
    default: ''
  },
  aboutText: {
    type: String,
    default: ''
  },
  socialMedia: {
    facebook: String,
    instagram: String,
    twitter: String,
    youtube: String
  },
  mapEmbed: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Ensure only one settings document exists
settingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;

