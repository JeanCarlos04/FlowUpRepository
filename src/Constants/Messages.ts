import type { Users } from "./Users";

export type MessagesType = {
  _id: string;
  chat_id: string;
  sender_id: Users;
  message: string;
  imgs: string[];
  seen: boolean;
  createdAt: Date;
  replyingTo: MessagesType;
};
