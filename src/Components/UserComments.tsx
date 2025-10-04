import Posts from "./Posts";
import { useEffect, useState } from "react";
import type { Post } from "../Constants/Post";
import EmpyMessage from "./EmptyMessage";
import { FaCommentSlash } from "react-icons/fa6";

type UserCommentsProps = {
  userId: string;
};

export default function UserComments({ userId }: UserCommentsProps) {
  const [userComments, setUserComments] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`http://localhost:3000/getUserComments/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserComments(data);
        setLoading(false);
      });
  }, [userId]);

  console.log(userComments.map((comment) => console.log(comment.replyingTo)));

  return (
    <>
      {userComments.length > 0 || loading ? (
        <Posts posts={userComments} isComment={true} />
        
      ) : (
        <div className="noInfoDiv">
          <EmpyMessage
            Icon={FaCommentSlash}
            message="There isn't comments yet."
          />
        </div>
      )}
    </>
  );
}
