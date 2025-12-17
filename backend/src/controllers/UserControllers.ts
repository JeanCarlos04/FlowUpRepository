import UserSchema from "../models/UserSchema.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import NotificationsSchema from "../models/NotificationsSchema.ts";
import express from "express";
import mongoose from "mongoose";

type Request = express.Request;
type Response = express.Response;
declare global {
  namespace Express {
    interface Request {
      user: string;
    }
  }
}

export const getUsers = async (req: Request, res: Response) => {
  const users = await UserSchema.find()
    .populate("followers")
    .populate("following");
  res.json(users);
};

export const getUsersById = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const user = await UserSchema.findById(userId)
    .populate("followers")
    .populate("following");

  res.json(user);
};

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  try {
    await UserSchema.create({
      username,
      user_alias: username,
      email,
      password: hashed,
    });

    res.json({ message: "Registered successfully" });
  } catch (err) {
    console.log(err);
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const foundedUser = await UserSchema.findOne({ email });
  if (!foundedUser) return res.status(404).json({ mesage: "User not found" });

  const isMatch = await bcrypt.compare(password, foundedUser?.password);

  if (!isMatch) return res.status(401).json({ mesage: "Invalid password" });

  const token = jwt.sign({ id: foundedUser._id }, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });

  res.cookie("token", token);
  res.json({ message: "Logged successfully" });
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const myUser = await UserSchema.findById(req.user);

    res.json(myUser);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie("token");

  res.status(200).json({ message: "Cookie deleted" });
};

export const followUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { myUserId } = req.body;

  const userObjectId = new mongoose.Types.ObjectId(userId);

  try {
    const userToFollow = await UserSchema.findById(userId);
    if (!userToFollow)
      return res.status(404).json({ message: "User not found" });

    const myUser = await UserSchema.findById(myUserId);
    if (!myUser)
      return res.status(404).json({ message: "Your user is not found" });

    const isFollowing = userToFollow.followers.includes(myUserId);

    if (isFollowing) {
      userToFollow.followers = userToFollow.followers.filter(
        (u) => u.toString() !== myUserId.toString()
      );

      myUser.following = myUser.following.filter(
        (u) => u.toString() !== userId
      );
    } else {
      userToFollow.followers.push(myUserId);
      myUser.following.push(userObjectId);

      const addNotification = await NotificationsSchema.create({
        toUser: userId,
        sender: myUser,
        message: `${myUser.username} has follow you.`,
        type: "follow",
      });

      userToFollow.notifications.push(addNotification._id);
      userToFollow.save();
    }

    userToFollow.followers_count = userToFollow.followers.length;
    myUser.following_count = myUser.following.length;

    await myUser.save();
    await userToFollow.save();
    res.json(userToFollow);
  } catch (err) {
    console.error(err);
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { updates } = req.body;

  const cleanUpdates = Object.fromEntries(
    Object.entries(updates).filter(
      ([_, value]) => value !== undefined && value !== ""
    )
  );

  const foundedUser = await UserSchema.findByIdAndUpdate(
    userId,
    {
      $set: cleanUpdates,
    },
    { new: true }
  );
  if (!foundedUser) return res.status(404).json({ message: "User not found" });

  res.json(foundedUser);
};

export const uploadAvatar = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    const { userId } = req.params;

    if (!file) {
      return res.status(400).json({ error: "No se subió ningún archivo" });
    }

    await UserSchema.findByIdAndUpdate(
      userId,
      {
        avatar_url: file.originalname,
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Avatar subido exitosamente",
      imageUrl: file,
    });
  } catch (error) {
    console.error("Error al subir avatar:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const getFollows = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const foundedUser = await UserSchema.findById(userId).populate([
    { path: "followers", select: "username user_alias avatar_url" },
    { path: "following", select: "username user_alias avatar_url" },
  ]);

  res.json(foundedUser);
};
