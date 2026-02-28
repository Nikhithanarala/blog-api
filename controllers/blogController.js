const Blog = require("../models/Blog");

/* CREATE BLOG */
exports.createBlog = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* GET ALL BLOGS WITH FILTERING */
exports.getAllBlogs = async (req, res) => {
  try {
    const { status, author, tag } = req.query;

    let filter = {};

    if (status) filter.status = status;
    if (author) filter.author = author;
    if (tag) filter.tags = tag;

    const blogs = await Blog.find(filter);
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* GET BLOG BY ID + INCREMENT VIEWS */
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog)
      return res.status(404).json({ message: "Blog not found" });

    blog.views += 1;
    await blog.save();

    res.status(200).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* UPDATE BLOG */
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!blog)
      return res.status(404).json({ message: "Blog not found" });

    res.status(200).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* DELETE BLOG */
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog)
      return res.status(404).json({ message: "Blog not found" });

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* STATS SUMMARY */
exports.getStatsSummary = async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();
    const publishedBlogs = await Blog.countDocuments({ status: "Published" });
    const draftBlogs = await Blog.countDocuments({ status: "Draft" });

    res.status(200).json({
      totalBlogs,
      publishedBlogs,
      draftBlogs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};