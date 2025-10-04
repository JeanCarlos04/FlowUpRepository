import Posts from "./Posts";
import { useEffect, useState } from "react";
import type { Post } from "../Constants/Post";
import { FaHeartCrack } from "react-icons/fa6";
import EmpyMessage from "./EmptyMessage";

type UsersLikesProps = {
  userId: string;
};

export default function UsersLikes({ userId }: UsersLikesProps) {
  const [userLikes, setUserLikes] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`http://localhost:3000/getUserLikes/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserLikes(data);
        setLoading(false);
      });
  }, [userId]);

  return (
    <>
      {userLikes.length > 0 || loading ? (
        <Posts posts={userLikes} />
      ) : (
        <div className="noInfoDiv">
          <EmpyMessage
            Icon={FaHeartCrack}
            message="There isn't post liked yet."
          />
        </div>
      )}
    </>
  );
}
