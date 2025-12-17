import { useEffect, useState } from "react";
import { useContextHook } from "../Hooks/useContextHook";
import { Link } from "react-router-dom";
import FollowButton from "./FollowButton";
import CloseModalBtn from "./CloseModal";
import type { Users } from "../Constants/Users";

export default function ShowFollows() {
  const { myProfile, setActiveModal, activeModal } = useContextHook();
  const [followsData, setFollowsData] = useState<Users>();
  const [follows, setFollows] = useState<"followers" | "following">(
    "followers"
  );

  useEffect(() => {
    fetch(`http://localhost:3000/user/follows/${myProfile?._id}`)
      .then((res) => res.json())
      .then((data) => setFollowsData(data));
  }, [myProfile?._id]);

  return (
    <>
      {activeModal.followsModal && (
        <article className="followsArticle">
          <header className="followsHeader">
            <button
              className="followBtns"
              onClick={() => setFollows("followers")}
            >
              Followers
            </button>
            <button
              className="followBtns"
              onClick={() => setFollows("following")}
            >
              Following
            </button>
          </header>
          {follows === "followers" ? (
            <div className="followsContainer">
              <h2 className="followsTitle">Followers</h2>
              {followsData?.followers.map((follower) => {
                return (
                  <div key={follower._id} className="followInfoContainer">
                    <div key={follower._id} className="followInfoContainer">
                      <img
                        alt="User photo"
                        src={`http://localhost:3000/uploads/${follower.avatar_url}`}
                        className="postUserImg"
                      />
                      <Link
                        className="linkElement"
                        to={`/profile/${follower._id}`}
                      >
                        <div className="divNameInfo">
                          <h1 className="userUserName">
                            {follower.user_alias}
                          </h1>
                          <h2 className="userTitleH1">@{follower.username}</h2>
                        </div>
                      </Link>
                    </div>
                    <FollowButton profileId={follower._id} />
                  </div>
                );
              })}{" "}
            </div>
          ) : (
            <div className="followsContainer">
              <h2 className="followsTitle">Following</h2>
              {followsData?.following.map((follow) => {
                return (
                  <div key={follow._id} className="followInfoContainer">
                    <div className="followImgInfoDiv">
                      <img
                        alt="User photo"
                        src={`http://localhost:3000/uploads/${follow.avatar_url}`}
                        className="postUserImg"
                      />
                      <Link
                        className="linkElement"
                        to={`/profile/${follow._id}`}
                      >
                        <div className="divNameInfo">
                          <h1 className="userUserName">{follow.user_alias}</h1>
                          <h2 className="userTitleH1">@{follow.username}</h2>
                        </div>
                      </Link>
                    </div>
                    <FollowButton profileId={follow._id} />
                  </div>
                );
              })}
            </div>
          )}
          <CloseModalBtn
            setShowModal={setActiveModal}
            showModal={activeModal}
          />
        </article>
      )}
    </>
  );
}
