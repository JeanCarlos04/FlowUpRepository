import Messages from "../models/Messages.ts";
import express from "express";

type Request = express.Request;
type Response = express.Response;

export const getMessages = async (req: Request, res: Response) => {
  const { chatId } = req.params;

  const messages = await Messages.find({ chat_id: { $eq: chatId } }).populate([
    { path: "sender_id", select: "username user_alias email avatar_url" },
    {
      path: "replyingTo",
      populate: {
        path: "sender_id",
        select: "username user_alias email avatar_url",
      },
    },
  ]);

  res.json(messages);
};
