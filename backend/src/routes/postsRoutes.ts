// src/routes/postsRoutes.ts
import { Router, type RequestHandler } from "express";
import { DataPost } from "../models/PostModel";
import { addReplyToComment } from "../service/addReplyToComment";

const router = Router();

// 📌 Obtener todos los posts
const getAllPosts: RequestHandler = async (req, res) => {
  try {
    const posts = await DataPost.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los posts" });
  }
};

// 📌 Obtener un post por ID
const getPostById: RequestHandler = async (req, res) => {
  try {
    const post = await DataPost.findById(req.params.id);
    if (!post) {
      res.status(404).json({ error: "Post no encontrado" });
      return;
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar el post" });
  }
};

// 📌 Crear nuevo post
const createPost: RequestHandler = async (req, res) => {
  try {
    const newPost = new DataPost(req.body);
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ error: "Error al guardar el post" });
  }
};

// 📌 Actualizar un post
const updatePost: RequestHandler = async (req, res) => {
  try {
    const updatedPost = await DataPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedPost) {
      res.status(404).json({ error: "Post no encontrado" });
      return;
    }
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el post" });
  }
};

// 📌 Eliminar un post
const deletePost: RequestHandler = async (req, res) => {
  try {
    const deletedPost = await DataPost.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      res.status(404).json({ error: "Post no encontrado" });
      return;
    }
    res.json({ message: "Post eliminado con éxito" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el post" });
  }
};

const addCommentToPost: RequestHandler = async (req, res) => {
  try {
    const postId = req.params.postId;
    const newComment = req.body;

    const post = await DataPost.findById(postId);
    if (!post) {
      res.status(404).json({ error: "Post no encontrado" });
      return;
    }

    post.comments.push(newComment);
    const updatedPost = await post.save();

    res.status(201).json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: "Error al agregar comentario" });
  }
};

const addReplyToCommentHandler: RequestHandler = async (req, res) => {
  try {
    const { postId, commentId } = req.params;
    const newReply = req.body;

    const updatedPost = await addReplyToComment(postId, commentId, newReply);
    res.status(201).json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: error.message || "Error al agregar reply" });
  }
};

// Rutas

router.get("/", getAllPosts);
router.post("/", createPost);
router.post("/:postId/comments", addCommentToPost);
router.post("/:postId/comments/:commentId/replies", addReplyToCommentHandler);
router.get("/:id", getPostById);
router.patch("/:id", updatePost);
router.delete("/:id", deletePost);

export default router;
