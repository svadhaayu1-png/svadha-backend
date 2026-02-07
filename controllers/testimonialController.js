import Testimonial from '../models/Testimonial.js';
import path from 'path';
import fs from 'fs';

// @desc    Get all testimonials
// @route   GET /api/testimonials
export const getTestimonials = async (req, res) => {
  try {
    const { active } = req.query;
    const query = active === 'true' ? { isActive: true } : {};
    
    const testimonials = await Testimonial.find(query).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single testimonial
// @route   GET /api/testimonials/:id
export const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create testimonial
// @route   POST /api/testimonials
export const createTestimonial = async (req, res) => {
  try {
    const { name, message, rating, location, isActive } = req.body;
    
    const testimonialData = {
      name,
      message,
      rating: rating ? parseInt(rating) : 5,
      location,
      isActive: isActive !== undefined ? isActive === 'true' : true
    };

    if (req.file) {
      testimonialData.image = `/uploads/${req.file.filename}`;
    }

    const testimonial = await Testimonial.create(testimonialData);
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
export const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    const { name, message, rating, location, isActive } = req.body;
    
    testimonial.name = name || testimonial.name;
    testimonial.message = message || testimonial.message;
    testimonial.rating = rating ? parseInt(rating) : testimonial.rating;
    testimonial.location = location !== undefined ? location : testimonial.location;
    testimonial.isActive = isActive !== undefined ? isActive === 'true' : testimonial.isActive;

    if (req.file) {
      // Delete old image if exists
      if (testimonial.image) {
        const oldImagePath = path.join(process.cwd(), 'server', testimonial.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      testimonial.image = `/uploads/${req.file.filename}`;
    }

    const updatedTestimonial = await testimonial.save();
    res.json(updatedTestimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    // Delete image if exists
    if (testimonial.image) {
      const imagePath = path.join(process.cwd(), 'server', testimonial.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

