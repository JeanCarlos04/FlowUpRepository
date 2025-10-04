import Posts from "./Posts";
import type { Post } from "../Constants/Post";
import { useEffect, useState } from "react";

type PostCommentsProps = {
  parentPost: Post["_id"] | undefined;
};

export default function PostComments({ parentPost }: PostCommentsProps) {
  const [comments, setComments] = useState<Post[]>([]);

  const getComments = async () => {
    const res = await fetch(`http://localhost:3000/getComments/${parentPost}`);
    const data = await res.json();
    setComments(data.comments);
  };

  useEffect(() => {
    getComments();
  }, []);

  return (
    <>
      <Posts posts={comments} isComment={true} openShowReplies={true} />
    </>
  );
}
