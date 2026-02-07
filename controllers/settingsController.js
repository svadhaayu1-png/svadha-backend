import Settings from '../models/Settings.js';
import path from 'path';
import fs from 'fs';

// @desc    Get settings
// @route   GET /api/settings
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.getSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update settings
// @route   PUT /api/settings
export const updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }

    const {
      clinicName,
      address,
      phone,
      email,
      heroTitle,
      heroSubtitle,
      aboutText,
      socialMedia,
      mapEmbed
    } = req.body;

    if (clinicName) settings.clinicName = clinicName;
    if (address) settings.address = address;
    if (phone) settings.phone = phone;
    if (email) settings.email = email;
    if (heroTitle) settings.heroTitle = heroTitle;
    if (heroSubtitle) settings.heroSubtitle = heroSubtitle;
    if (aboutText) settings.aboutText = aboutText;
    if (mapEmbed) settings.mapEmbed = mapEmbed;
    
    if (socialMedia) {
      try {
        const social = typeof socialMedia === 'string' ? JSON.parse(socialMedia) : socialMedia;
        settings.socialMedia = { ...settings.socialMedia, ...social };
      } catch (e) {
        // Invalid JSON, skip
      }
    }

    if (req.file) {
      // Delete old image if exists
      if (settings.heroImage) {
        const oldImagePath = path.join(process.cwd(), 'server', settings.heroImage);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      settings.heroImage = `/uploads/${req.file.filename}`;
    }

    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

