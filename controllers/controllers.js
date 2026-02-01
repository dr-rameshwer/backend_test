import MyModel from "../models/myModel.js";

export const createPost = async (req, res) => {
  try {
    const data = await MyModel.create(req.body);
    if (data) {
      return res.status(201).json(data);
    }
    return res.status(400).json({ message: "Failed to create post" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const data = await MyModel.find();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
export const getPostById = async (req, res) => {
  try {
    const data = await MyModel.findById(req.params.id);
    if (data) {
      return res.status(200).json(data);
    }
    return res.status(404).json({ message: "Post not found" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
export const deletePostById = async (req, res) => {
  try {
    const data = await MyModel.findByIdAndDelete(req.params.id);
    if (data) {
      return res.status(200).json({ message: "Post deleted successfully" });
    }
    return res.status(404).json({ message: "Post not found" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const updatePostById = async (req, res) => {
  try {
    const data = await MyModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (data) {
      return res.status(200).json(data);
    }
    return res.status(404).json({ message: "Post not found" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
