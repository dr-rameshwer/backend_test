import {
  createPost,
  deletePostById,
  getAllPosts,
  getPostById,
  updatePostById,
} from "../controllers/controllers.js";

import express from "express";

const router = express.Router();

router.post("/", createPost);
router.get("/", getAllPosts);
router.delete("/:id", deletePostById);
router.get("/:id", getPostById);
router.put("/:id", updatePostById);

export default router;
