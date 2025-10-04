import type { Users } from "../Constants/Users";
import MoreOptionBtn from "./MoreOptionBtn";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MoreOptionModal from "./MoreOptionModal";
import { useContextHook } from "../Hooks/useContextHook";

export default function UsersRecommended() {
  const [users, setUsers] = useState<Users[]>([]);
  const {
    showOptionModal,
    setShowOptionModal,
    toggleShowModal,
    setToggleShowModal,
  } = useContextHook();
  useEffect(() => {
    fetch("http://localhost:3000/getUsers")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="principalUsersAsideContainer">
      <aside className="usersRecommendedAside">
        <h1 className="recommendedTitleAside">You may like</h1>
        {users.slice(0, 4).map((user) => {
          return (
            <Link
              key={user._id}
              className="linkElement"
              to={`/profile/${user._id}`}
            >
              <article className="recommendedUserArticle">
                <div className="userOptionsSeparator">
                  <div className="recommendedInfoContainer">
                    <img
                      alt="User photo"
                      className="recommendedUserImg"
                      src={`http://localhost:3000${user.avatar_url}`}
                    />
                    <div className="recommendedNamesContainer">
                      <h1 className="recommendedUser">{user.user_alias}</h1>
                      <h2 className="recommendedUsername">@{user.username}</h2>
                    </div>
                  </div>
                  {showOptionModal === user._id && toggleShowModal && (
                    <MoreOptionModal users={showOptionModal} />
                  )}
                </div>

                <div
                  className="optionsBtnDiv"
                  onClick={(e) => {
                    setShowOptionModal(user._id);
                    setToggleShowModal(!toggleShowModal);
                    e.stopPropagation();
                    e.preventDefault();
                  }}
                >
                  <MoreOptionBtn />
                </div>
              </article>
            </Link>
          );
        })}
      </aside>
    </div>
  );
}
