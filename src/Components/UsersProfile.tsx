import { useEffect, useState } from "react";
import BlueButton from "./BlueButton";
import Posts from "./Posts";
import type { Post } from "../Constants/Post";
import MediaSection from "./MediaSection";
import CommentsSection from "./CommentsSection";
import LikesSection from "./LikeSection";
import UploadAvatar from "./uploadAvatar";

type UsersProfileProps = {
  userId: string;
};

export default function UsersProfile({ userId }: UsersProfileProps) {
  const [userData, setUserData] = useState<any>(null);
  const [media, setMedia] = useState<string[]>([]);
  const [likes, setLikes] = useState<{ postId: string; type: string }[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [likedPosts, setLikedPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<
    "posts" | "media" | "comments" | "likes"
  >("posts");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        // Traer datos del usuario (perfil)
        const profileRes = await fetch(
          `http://localhost:3001/api/profile/${userId}`
        );
        if (!profileRes.ok) throw new Error("Error cargando perfil");
        const profileData = await profileRes.json();
        setUserData(profileData.user);
        setMedia(profileData.media || []);
        setLikes(profileData.likes || []);

        // Traer posts del usuario
        const postsRes = await fetch(
          `http://localhost:3001/api/posts/user/${userId}`
        );
        if (!postsRes.ok) throw new Error("Error cargando posts");
        const postsData: Post[] = await postsRes.json();
        setPosts(postsData);

        // Traer comentarios del usuario
        const commentsRes = await fetch(
          `http://localhost:3001/api/posts/comments/user/${userId}`
        );
        if (!commentsRes.ok) throw new Error("Error cargando comentarios");
        const commentsData = await commentsRes.json();
        setComments(commentsData);

        // Filtrar posts liked
        if (profileData.likes && postsData) {
          const likedIds = profileData.likes.map((like: any) => like.postId);
          // Si solo tienes posts del usuario, solo mostrará liked posts del mismo usuario
          // Si quieres liked posts de todo el sistema, necesitarás otro fetch (no incluido aquí)
          const filteredLikedPosts = postsData.filter((post) =>
            likedIds.includes(post._id)
          );
          setLikedPosts(filteredLikedPosts);
        }
      } catch (err: any) {
        setError(err.message || "Error desconocido");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [userId]);

  if (loading) return <p>Cargando perfil...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!userData) return <p>Cargando perfil...</p>;

  return (
    <section className="profileSection">
      <header className="profileHeader">
        <div className="profileSubContainer">
          <div className="profileImgNamesDiv">
            <UploadAvatar userId={userData._id} />
            <div className="profileNamesContainer">
              <h1 className="profileName">{userData.user_name}</h1>
              <h2 className="profileUsername">@{userData.user_name}</h2>
            </div>
          </div>
          <BlueButton
            text="Update"
            textSize="15px"
            buttonWidth="115px"
            buttonHeight="34px"
            img="/svg/EditWhite.svg"
            imgSize="18px"
          />
        </div>

        <p className="profileBio">{userData.bio}</p>
        <div className="profileMoreInfoContainer">
          <h3 className="moreInfo">
            <img
              alt="Calendar icon"
              className="moreInfoIcon"
              src="/svg/CalendarGray.svg"
            />{" "}
            Joined / {new Date(userData.created_at).toLocaleDateString()}
          </h3>
          <h3 className="moreInfo">
            <img
              alt="Location icon"
              className="moreInfoIcon"
              src="/svg/LocationGray.svg"
            />{" "}
            Location: {userData.location || "Not specified"}
          </h3>
          <h3 className="moreInfo">
            <img
              alt="Link icon"
              className="moreInfoIcon"
              src="/svg/LinkGray.svg"
            />{" "}
            {userData.links || "No links"}
          </h3>
        </div>

        <div className="profileCountsDiv">
          <h3 className="profileCounts">
            Following:{" "}
            <span className="spanCounts">{userData.following_count}</span>
          </h3>
          <h3 className="profileCounts">
            Followers:{" "}
            <span className="spanCounts">{userData.followers_count}</span>
          </h3>
          <h3 className="profileCounts">
            Posts: <span className="spanCounts">{posts.length}</span>
          </h3>
        </div>
      </header>

      <div className="profileBtnsContainer">
        {["posts", "media", "comments", "likes"].map((tab) => (
          <button
            key={tab}
            className={`profileInteractionBtns ${
              activeTab === tab ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab as any)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <article>
        {activeTab === "posts" && <Posts posts={posts} />}
        {activeTab === "media" && <MediaSection media={media} />}
        {activeTab === "comments" && <CommentsSection comments={comments} />}
        {activeTab === "likes" && <LikesSection likedPosts={likedPosts} />}
      </article>
    </section>
  );
}
