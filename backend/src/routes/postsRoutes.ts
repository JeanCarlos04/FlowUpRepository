import Router from "express";
import { upload } from "../middlewares/multerAcess.ts";
import {
  createPost,
  getAllPost,
  getPostComments,
  getUsersPost,
  getUserComments,
  getUserLikes,
  getFollowingPost,
  // getPostReplies,
} from "../controllers/postControllers.ts";
import { authAccess } from "../middlewares/authAccess.ts";
import {
  register,
  login,
  getProfile,
  followUser,
  getUsers,
  updateProfile,
  getUsersById,
  uploadAvatar,
} from "../controllers/UserControllers.ts";
import {
  postLikesFunction,
  createComment,
  createReplie,
  commentLikeFunction,
} from "../controllers/postFunctionControllers.ts";
import {
  getNotifications,
  deleteNotification,
} from "../controllers/notificationControllers.ts";

const router = Router();

router.get("/getPost", getAllPost);
router.get("/getUserPost/:userId", getUsersPost);
router.get("/getUserComments/:userId", getUserComments);
router.get("/getUserLikes/:userId", getUserLikes);
router.get("/getFollowingPosts/:userId", getFollowingPost);
router.post("/uploadAvatar/:userId", upload.single("imgProfile"), uploadAvatar);

router.get("/getNotifications/:userId", getNotifications);
router.post("/deleteNotification/:notificationId", deleteNotification);

// router.get("/getPostReplies/:postId", getPostReplies);
router.get("/getComments/:postId", getPostComments);
router.post("/createPost", authAccess, createPost);
router.post("/createComment/:postId", createComment);
router.post("/createReplie/:commentId", createReplie);
router.post("/likePost/:postId", postLikesFunction);
router.post("/likeComment/:commentId", commentLikeFunction);
router.post("/follow/:userId", followUser);

router.get("/getUsers", getUsers);
router.get("/getUsersById/:userId", getUsersById);
router.post("/register", register);
router.post("/login", login);
router.get("/getProfile", authAccess, getProfile);
router.post("/updateProfile/:userId", updateProfile);

export default router;
