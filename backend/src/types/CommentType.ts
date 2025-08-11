export type CommentType = NonNullable<Post["comments"]>[number];

export type Post = {
  user: {
    // ✅
    id: `${string}-${string}-${string}-${string}-${string}`;
    user_alias: string;
    user_name: string;
    avatar_url: string;
    is_verified?: boolean;
    is_following?: boolean;
  };
  _id: `${string}-${string}-${string}-${string}-${string}`; // ✅
  text: string; // ✅
  imgs?: string[];
  video_url?: string[];
  created_at: Date | string; // ✅
  likes: number;
  shares: number;
  is_liked_by_current_user: boolean;
  location?: string;
  tags?: string[];
  comments?: Post[];
};
