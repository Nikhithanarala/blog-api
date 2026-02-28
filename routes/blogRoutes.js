const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const auth = require("../connector/auth");

// Stats route
router.get("/stats/summary", blogController.getStatsSummary);

// Public routes
router.post("/", blogController.createBlog);
router.get("/", blogController.getAllBlogs);
router.get("/:id", blogController.getBlogById);

// Protected routes (login required)
router.put("/:id", auth, blogController.updateBlog);
router.delete("/:id", auth, blogController.deleteBlog);

module.exports = router;