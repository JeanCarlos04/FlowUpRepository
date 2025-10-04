import type { Post } from "./Post";
import type { Users } from "./Users";

export type Notifications = {
  _id?: string;
  toUser: Post["user"]["_id"] | Users["_id"];
  sender: Post["user"]["_id"] | Users["_id"];
  type: "like" | "comment" | "follow" | "system";
  message: string;
  isRead: boolean;
  post?: Post["_id"];
  comment?: Post["_id"];
  createdAt: Date;
};

// export const notifications: Notifications[] = [
//   {
//     _id: "notif1",
//     toUser: {
//       _id: "user123",
//       username: "johndoe",
//       user_alias: "@john",
//       avatar_url: "https://example.com/avatar1.png",
//       isVerified: true,
//     },
//     type: "like",
//     message: "johndoe liked your post",
//     post: {
//       _id: "post123",
//       text: "This is a test post",
//       imgs: ["https://example.com/image.png"],
//     },
//     createdAt: new Date(),
//     isRead: false,
//   },
//   {
//     _id: "notif2",
//     toUser: {
//       _id: "user456",
//       username: "janedoe",
//       user_alias: "@jane",
//       avatar_url: "https://example.com/avatar2.png",
//     },
//     type: "comment",
//     message: "janedoe commented: Nice photo!",
//     post: {
//       _id: "post456",
//       text: "Another post here",
//     },
//     createdAt: new Date(),
//     isRead: true,
//   },
//   {
//     _id: "notif3",
//     toUser: {
//       _id: "user789",
//       username: "alex99",
//       user_alias: "@alex",
//       avatar_url: "https://example.com/avatar3.png",
//     },
//     type: "follow",
//     message: "alex99 started following you",
//     createdAt: new Date(),
//     isRead: false,
//   },
// ];
