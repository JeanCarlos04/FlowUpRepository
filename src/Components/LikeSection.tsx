import type { Post } from "../Constants/Post";
import Posts from "./Posts";

type LikesSectionProps = {
  likedPosts: Post[];
};

export default function LikesSection({ likedPosts }: LikesSectionProps) {
  if (likedPosts.length === 0) return <p>No hay likes aún.</p>;

  return <Posts posts={likedPosts} />;
}
