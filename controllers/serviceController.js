import Service from '../models/Service.js';
import path from 'path';
import fs from 'fs';

// @desc    Get all services
// @route   GET /api/services
export const getServices = async (req, res) => {
  try {
    const { active } = req.query;
    const query = active === 'true' ? { isActive: true } : {};
    
    const services = await Service.find(query).sort({ order: 1, createdAt: -1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
export const getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create service
// @route   POST /api/services
export const createService = async (req, res) => {
  try {
    const { title, description, benefits, category, duration, price, isActive, order } = req.body;
    
    const serviceData = {
      title,
      description,
      benefits: benefits ? (Array.isArray(benefits) ? benefits : JSON.parse(benefits)) : [],
      category,
      duration,
      price,
      isActive: isActive !== undefined ? isActive === 'true' : true,
      order: order ? parseInt(order) : 0
    };

    if (req.file) {
      serviceData.image = `/uploads/${req.file.filename}`;
    }

    const service = await Service.create(serviceData);
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
export const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const { title, description, benefits, category, duration, price, isActive, order } = req.body;
    
    service.title = title || service.title;
    service.description = description || service.description;
    service.benefits = benefits ? (Array.isArray(benefits) ? benefits : JSON.parse(benefits)) : service.benefits;
    service.category = category || service.category;
    service.duration = duration !== undefined ? duration : service.duration;
    service.price = price !== undefined ? price : service.price;
    service.isActive = isActive !== undefined ? isActive === 'true' : service.isActive;
    service.order = order !== undefined ? parseInt(order) : service.order;

    if (req.file) {
      // Delete old image if exists
      if (service.image) {
        const oldImagePath = path.join(process.cwd(), 'server', service.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      service.image = `/uploads/${req.file.filename}`;
    }

    const updatedService = await service.save();
    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Delete image if exists
    if (service.image) {
      const imagePath = path.join(process.cwd(), 'server', service.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

