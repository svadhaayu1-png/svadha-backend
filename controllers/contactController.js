import Contact from '../models/Contact.js';
import Service from '../models/Service.js';
import Testimonial from '../models/Testimonial.js';
import Blog from '../models/Blog.js';
import { sendContactEmail } from '../utils/emailService.js';

// @desc    Get dashboard stats
// @route   GET /api/contact/stats
export const getStats = async (req, res) => {
  try {
    const [services, testimonials, blogs, contacts, pendingContacts] = await Promise.all([
      Service.countDocuments(),
      Testimonial.countDocuments(),
      Blog.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'pending' })
    ]);

    res.json({
      services,
      testimonials,
      blogs,
      contacts,
      pendingContacts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all contacts
// @route   GET /api/contact
export const getContacts = async (req, res) => {
  try {
    const { status, type } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type) query.type = type;
    
    const contacts = await Contact.find(query).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single contact
// @route   GET /api/contact/:id
export const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create contact
// @route   POST /api/contact
export const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message, type, preferredTime, issue } = req.body;
    
    // Save contact to database
    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      type: type || 'contact',
      preferredTime,
      issue
    });

    // Send email notification (don't wait for it to complete)
    sendContactEmail({
      name,
      email,
      phone,
      subject,
      message,
      type: type || 'contact',
      preferredTime,
      issue
    }).catch(err => {
      console.error('Email sending failed (but contact saved):', err);
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update contact
// @route   PUT /api/contact/:id
export const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    const { status, ...updateData } = req.body;
    
    if (status) {
      contact.status = status;
    }
    
    Object.assign(contact, updateData);
    const updatedContact = await contact.save();
    
    res.json(updatedContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete contact
// @route   DELETE /api/contact/:id
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

