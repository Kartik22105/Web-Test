const express = require('express');
const Blog = require('../models/blog');
const router = express.Router();

router.get('/blogs', async (req, res) => {
  const blogs = await Blog.find();
  res.render('index', { blogs, user: req.user });
});

router.get('/blogs/new', (req, res) => {
  res.render('blogs/new');
});

router.post('/blogs', async (req, res) => {
  await Blog.create({
    blogContent: req.body.blogContent,
    author: req.body.author
  });
  res.redirect('/blogs');
});

router.get('/blogs/:id/edit', async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render('blogs/edit', { blog });
});

router.post('/blogs/:id/edit', async (req, res) => {
  await Blog.findByIdAndUpdate(req.params.id, {
     blogContent: req.body.blogContent
  });
  res.redirect('/blogs');
});

module.exports = router;