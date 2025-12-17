import Router from "express";
import { upload } from "../config/multerConfig.ts";
import {
  createPost,
  getAllPost,
  getPostComments,
  getUsersPost,
  getUserComments,
  getUserLikes,
  getFollowingPost,
  getCommentsReplies,
  getPostById,
} from "../controllers/postControllers.ts";
import { authAccess } from "../middlewares/authAccess.ts";
import {
  register,
  login,
  getProfile,
  followUser,
  getUsers,
  updateProfile,
  logout,
  getUsersById,
  uploadAvatar,
  getFollows,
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
import { getMessages } from "../controllers/MessagesController.ts";
import { getChats, getIndividualChat } from "../controllers/ChatsController.ts";

const router = Router();

// USER APIs

router.post("/register", register);
router.post("/user/login", login);
router.get("/getUsers", getUsers);
router.get("/getUsersById/:userId", getUsersById);
router.get("/getProfile", authAccess, getProfile);
router.patch("/updateProfile/:userId", updateProfile);
router.get("/getUserPost/:userId", getUsersPost);
router.get("/getUserComments/:userId", getUserComments);
router.get("/getUserLikes/:userId", getUserLikes);
router.post("/follow/:userId", followUser);
router.get("/user/follows/:userId", getFollows);
router.post("/user/logout", authAccess, logout);

// POST APIs

router.get("/getPost", getAllPost);
router.post("/post/create/:userId", upload.single("imgs"), createPost);
router.post("/createComment/:postId", upload.single("imgs"), createComment);
router.get("/getFollowingPosts/:userId", authAccess, getFollowingPost);
router.get("/getComments/:postId", getPostComments);
router.post("/createReplie/:commentId", upload.single("imgs"), createReplie);
router.post("/likePost/:postId", postLikesFunction);
router.post("/likeComment/:commentId", commentLikeFunction);
router.get("/post/getPostById/:postId", getPostById);
router.get("/replies/get/:commentId", getCommentsReplies);

// MESSAGES APIs

router.get("/messages/get/:chatId", getMessages);

// CHATS APIs

router.get("/chats/get/:userId", getChats);
router.get("/chats/getIndividual/:user_1/:user_2", getIndividualChat);

// NOTIFICATION APIs

router.get("/getNotifications/:userId", getNotifications);
router.delete("/notification/delete/:notificationId", deleteNotification);

// MULTER

router.patch(
  "/user/uploadAvatar/:userId",
  upload.single("avatar_url"),
  uploadAvatar
);

export default router;
