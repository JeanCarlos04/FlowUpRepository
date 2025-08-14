import { Router, type RequestHandler } from "express";
import { DataPost } from "../models/PostModel";
import { addReplyToComment } from "../service/addReplyToComment";
import { authenticateToken } from "../middlewares/authMiddleware";

interface AuthRequest extends Request {
  user?: { id: string };
}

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

// 📌 Agregar comentario a un post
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

// 📌 Agregar reply a un comentario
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

// 📌 Dar like a post, comentario o reply
export const likePost: RequestHandler = async (req, res) => {
  const { postId } = req.params;
  const { commentId, replyId, isComment } = req.body;

  const authReq = req as unknown as AuthRequest;
  const userId = authReq.user?.id;

  if (!userId) {
    res.status(401).json({ error: "Usuario no autenticado" });
    return;
  }

  try {
    const post = await DataPost.findById(postId);
    if (!post) {
      res.status(404).json({ error: "Post no encontrado" });
      return;
    }

    if (isComment && commentId) {
      const comment = post.comments.find((c) => c._id.toString() === commentId);
      if (!comment) {
        res.status(404).json({ error: "Comentario no encontrado" });
        return;
      }

      if (replyId) {
        const reply = comment.replies.find((r) => r._id.toString() === replyId);
        if (!reply) {
          res.status(404).json({ error: "Respuesta no encontrada" });
          return;
        }

        const likedIndex = reply.usersWhoLiked?.indexOf(userId) ?? -1;
        if (likedIndex !== -1) {
          reply.usersWhoLiked.splice(likedIndex, 1);
          reply.likes = Math.max((reply.likes || 1) - 1, 0);
        } else {
          if (!reply.usersWhoLiked) reply.usersWhoLiked = [];
          reply.usersWhoLiked.push(userId);
          reply.likes = (reply.likes || 0) + 1;
        }
      } else {
        const likedIndex = comment.usersWhoLiked?.indexOf(userId) ?? -1;
        if (likedIndex !== -1) {
          comment.usersWhoLiked.splice(likedIndex, 1);
          comment.likes = Math.max((comment.likes || 1) - 1, 0);
        } else {
          if (!comment.usersWhoLiked) comment.usersWhoLiked = [];
          comment.usersWhoLiked.push(userId);
          comment.likes = (comment.likes || 0) + 1;
        }
      }
    } else {
      const likedIndex = post.usersWhoLiked.indexOf(userId);
      if (likedIndex !== -1) {
        post.usersWhoLiked.splice(likedIndex, 1);
        post.likes = Math.max((post.likes || 1) - 1, 0);
      } else {
        post.usersWhoLiked.push(userId);
        post.likes = (post.likes || 0) + 1;
      }
    }

    await post.save();
    res.json(post);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 📌 Obtener todos los posts de un usuario
// 📌 Obtener todos los posts de un usuario
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const userPosts = await DataPost.find({ "user.id": String(userId) })
      .sort({ created_at: -1 })
      .lean(); // más rápido que devolver documentos de Mongoose
    res.json(userPosts);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener posts del usuario" });
  }
});

// 📌 Obtener todos los comentarios de un usuario
router.get("/comments/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const posts = await DataPost.find().lean(); // lean para rendimiento
    const userComments: any[] = [];

    posts.forEach((post) => {
      post.comments?.forEach((comment) => {
        if (comment.user?.id === String(userId)) {
          userComments.push({
            ...comment,
            postId: post._id,
          });
        }
      });
    });

    res.json(userComments);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener comentarios del usuario" });
  }
});


// Rutas
router.get("/", getAllPosts);
router.post("/", createPost);
router.patch("/:postId/like", authenticateToken, likePost);
router.post("/:postId/comments", addCommentToPost);
router.post("/:postId/comments/:commentId/replies", addReplyToCommentHandler);
router.get("/:id", getPostById); // debe ir después de las rutas específicas
router.patch("/:id", updatePost);
router.delete("/:id", deletePost);

export default router;
