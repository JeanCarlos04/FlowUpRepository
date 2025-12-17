import type { Users } from "./Users";

export type ChatsType = {
  _id: string;
  user_1: Users;
  user_2: Users;
  lastMessage: string;
  lastMessageDate: Date;
};
