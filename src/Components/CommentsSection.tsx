import Posts from "./Posts";
import type { Post } from "../Constants/Post";

type CommentsSectionProps = {
  comments: Post[];
};

export default function CommentsSection({ comments }: CommentsSectionProps) {
  if (comments.length === 0) return <p>No hay comentarios aún.</p>;

  return <Posts posts={comments} />;
}
