import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import Posts from "../Components/Posts";
import UsersRecommended from "../Components/UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import BlueButton from "../Components/BlueButton";
import { useContextHook } from "../Hooks/useContextHook";
import CrearPost from "../Components/CreatePosts";
import { useState, useEffect } from "react";
import type { Post } from "../Constants/Post";

export default function Home() {
  const { post, activeModal, myProfile } = useContextHook();
  const [followingPost, setFollowingPost] = useState<Post[]>([]);
  const width = useWidthHook();
  const [activeTab, setActiveTab] = useState<"yourPage" | "following">(
    "yourPage"
  );

  useEffect(() => {
    if (!myProfile) return;
    fetch(`http://localhost:3000/getFollowingPosts/${myProfile?._id}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setFollowingPost(data));
  }, [myProfile]);

  return (
    <div className="principalHomeContainer">
      <Nav />
      <div className="HomeContentContainer">
        <Aside />

        <main className="mainSection">
          <section className="sectionPrincipalPosts">
            <header className="headerContainer">
              <BlueButton
                isActive={activeTab === "yourPage"}
                tabValue="yourPage"
                buttonWidth="auto"
                buttonHeight="30px"
                textSize={width > 768 ? "16px" : "15px"}
                text="Your Page"
                paddingInline={width > 768 ? "20px" : "15px"}
                setActiveTab={setActiveTab}
              />
              <BlueButton
                isActive={activeTab === "following"}
                tabValue="following"
                buttonWidth="auto"
                buttonHeight="30px"
                textSize={width > 768 ? "16px" : "15px"}
                text="Following"
                paddingInline="20px"
                setActiveTab={setActiveTab}
              />
            </header>
            {activeTab === "yourPage" && (
              <div className="postContainerDiv">
                <Posts posts={post} />
              </div>
            )}
            {activeTab === "following" && (
              <div className="postContainerDiv">
                <Posts posts={followingPost} />
              </div>
            )}
          </section>
          {width > 1024 ? <UsersRecommended /> : null}
        </main>
        {activeModal.createPost && <CrearPost />}
      </div>
    </div>
  );
}
