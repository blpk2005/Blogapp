import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const post = await Post.create({ ...req.body, username: req.user.username });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Error creating post" });
  }
};

export const getPosts = async (req, res) => {
  const { search = "", page = 1, limit = 5 } = req.query;
  const query = { title: { $regex: search, $options: "i" } };
  const posts = await Post.find(query).skip((page - 1) * limit).limit(Number(limit));
  res.json(posts);
};

export const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.json(post);
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (post.username !== req.user.username) return res.status(403).json({ message: "Forbidden" });

  Object.assign(post, req.body);
  await post.save();
  res.json(post);
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (post.username !== req.user.username) return res.status(403).json({ message: "Forbidden" });

  await post.deleteOne();
  res.json({ message: "Deleted" });
};
