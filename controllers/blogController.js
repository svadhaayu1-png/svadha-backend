import Blog from '../models/Blog.js';
import path from 'path';
import fs from 'fs';

// @desc    Get all blogs
// @route   GET /api/blog
export const getBlogs = async (req, res) => {
  try {
    const { published } = req.query;
    const query = published === 'true' ? { isPublished: true } : {};
    
    const blogs = await Blog.find(query).sort({ publishedAt: -1, createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single blog by slug
// @route   GET /api/blog/:slug
export const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    
    // Increment views
    blog.views += 1;
    await blog.save();
    
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create blog
// @route   POST /api/blog
export const createBlog = async (req, res) => {
  try {
    const { title, content, excerpt, author, tags, isPublished } = req.body;
    
    const blogData = {
      title,
      content,
      excerpt,
      author: author || 'Admin',
      tags: tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : [],
      isPublished: isPublished === 'true'
    };

    if (req.file) {
      blogData.image = `/uploads/${req.file.filename}`;
    }

    const blog = await Blog.create(blogData);
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update blog
// @route   PUT /api/blog/:id
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const { title, content, excerpt, author, tags, isPublished } = req.body;
    
    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.excerpt = excerpt !== undefined ? excerpt : blog.excerpt;
    blog.author = author || blog.author;
    blog.tags = tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : blog.tags;
    
    if (isPublished === 'true' && !blog.publishedAt) {
      blog.publishedAt = new Date();
    }
    blog.isPublished = isPublished !== undefined ? isPublished === 'true' : blog.isPublished;

    if (req.file) {
      // Delete old image if exists
      if (blog.image) {
        const oldImagePath = path.join(process.cwd(), 'server', blog.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      blog.image = `/uploads/${req.file.filename}`;
    }

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete blog
// @route   DELETE /api/blog/:id
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Delete image if exists
    if (blog.image) {
      const imagePath = path.join(process.cwd(), 'server', blog.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

