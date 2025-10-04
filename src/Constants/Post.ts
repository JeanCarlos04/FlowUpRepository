import type { Users } from "./Users";

export type Post = {
  user: {
    _id: string;
    username: string;
    user_alias: string;
    avatar_url: string;
    isVerified?: boolean;
  };
  _id: string;
  text: string;
  imgs?: string[];
  video_url?: string;
  createdAt: Date;
  likedBy: Users["_id"];
  likes: number;
  comments: Post[];
  replyingTo: Post;
  replies: Post[];
  shares: number;
  is_liked_by_current_user: boolean;
  location?: string;
  tags?: string[];
  is_following?: boolean;
};
