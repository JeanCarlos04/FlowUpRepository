import Posts from "./Posts";
import { useEffect, useState } from "react";
import type { Post } from "../Constants/Post";
import EmpyMessage from "./EmptyMessage";
import { FaFeatherPointed } from "react-icons/fa6";

type UsersPostProps = {
  userId: string;
};

export default function UsersPost({ userId }: UsersPostProps) {
  const [userPost, setUserPost] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`http://localhost:3000/getUserPost/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserPost(data);
        setLoading(false);
      });
  }, [userId]);

  return (
    <>
      {userPost.length > 0 || loading ? (
        <Posts posts={userPost} />
      ) : (
        <div className="noInfoDiv">
          <EmpyMessage
            Icon={FaFeatherPointed}
            message="There isn't post yet."
          />
        </div>
      )}
    </>
  );
}
