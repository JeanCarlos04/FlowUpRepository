import Posts from "./Posts";
import type { Post } from "../Constants/Post";
import { useEffect } from "react";
import { useContextHook } from "../Hooks/useContextHook";

type PostCommentsProps = {
  parentPost: Post["_id"] | undefined;
};

export default function PostComments({ parentPost }: PostCommentsProps) {
  const { comments, setComments } = useContextHook();

  useEffect(() => {
    fetch(`http://localhost:3000/getComments/${parentPost}`)
      .then((res) => res.json())
      .then((data) => setComments(data.comments));
  }, [parentPost]);

  return (
    <>
      <Posts posts={comments} isComment={true} openShowReplies={true} />
    </>
  );
}
