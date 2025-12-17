import type { Post } from "./Post";
import type { Users } from "./Users";

export type Notifications = {
  _id?: string;
  toUser: Users;
  sender: Users;
  type: "like" | "comment" | "follow" | "system";
  message: string;
  isRead: boolean;
  post?: Post["_id"];
  comment?: Post["_id"];
  createdAt: Date;
};
