import type { Post } from "./Post";

export type Users = {
  _id: string;
  username: string;
  user_alias: string;
  avatar_url: string;
  is_verified?: boolean;
  bio?: string;
  location?: string;
  followers: Users[];
  following: Users[];
  followers_count?: number;
  following_count?: number;
  posts?: Post[];
  createdAt?: Date | string;
  email?: string;
  phone?: string;
  links?: string;
  is_private?: boolean;
  post_count: number;
  media: string[];
};
