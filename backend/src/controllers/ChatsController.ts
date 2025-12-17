import mongoose from "mongoose";
import Chats from "../models/Chats.ts";
import express from "express";

type Request = express.Request;
type Response = express.Response;

export const getChats = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const objectId = new mongoose.Types.ObjectId(userId);

  const chats = await Chats.find({
    $or: [{ user_1: objectId }, { user_2: objectId }],
  }).populate([
    { path: "user_1", select: "username user_alias email avatar_url" },
    { path: "user_2", select: "username user_alias email avatar_url" },
  ]);

  res.json(chats);
};

export const getIndividualChat = async (req: Request, res: Response) => {
  const { user_1, user_2 } = req.params;

  const chats = await Chats.findOne({
    $or: [
      { user_1: user_1, user_2: user_2 },
      { user_1: user_2, user_2: user_1 },
    ],
  }).populate([
    { path: "user_1", select: "username user_alias email avatar_url" },
    { path: "user_2", select: "username user_alias email avatar_url" },
  ]);

  res.json(chats);
};
