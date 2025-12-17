import { Link } from "react-router-dom";
import useWidthHook from "../Hooks/useWidthHook";
import BlueButton from "../Components/BlueButton";
import { useContextHook } from "../Hooks/useContextHook";
import { FaArrowRightFromBracket, FaRegCommentDots } from "react-icons/fa6";

type AsideProps = {
  showAside?: boolean;
};

export default function Aside({ showAside }: AsideProps) {
  const width = useWidthHook();
  const { setActiveModal, activeModal, myProfile } = useContextHook();

  const showCreatePost = () => {
    setActiveModal({ ...activeModal, createPost: true });
  };

  const logout = () => {
    fetch("http://localhost:3000/user/logout", {
      method: "POST",
      credentials: "include",
    });
  };

  return (
    <>
      {width > 1024 || showAside ? (
        <div
          className={`${
            width > 1024
              ? "principalAsideContainer"
              : "removePrincipalAsideContainer"
          } `}
        >
          <aside className="asideContainer">
            <nav className="navLinksContainer">
              <Link className="linkNavigator" to={"/"}>
                <img
                  alt="Home Icon"
                  className="asideIconImg"
                  src="/svg/Home.svg"
                />{" "}
                Home
              </Link>

              <Link className="linkNavigator" to={`/profile/${myProfile?._id}`}>
                <img
                  alt="User photo"
                  className="asideIconImg"
                  src="/svg/UserWhite.svg"
                />{" "}
                Profile
              </Link>
              <Link className="linkNavigator" to={"/notifications"}>
                <img
                  alt="Message icon"
                  className="asideIconImg"
                  src="/svg/BellWhite.svg"
                />{" "}
                Notifications
              </Link>
              <Link className="linkNavigator" to={"/messages"}>
                <FaRegCommentDots className="asideIconImg" />
                Messages
              </Link>
            </nav>

            <div className="newPostContainer">
              <div className="newPostDivisor">
                <h1 className="newPostH1">Express your ideas!</h1>
                <BlueButton
                  onClick={showCreatePost}
                  altImg="Feather icon"
                  imgSize="20px"
                  textSize="18px"
                  text="New post"
                  buttonWidth="160px"
                  buttonHeight="35px"
                  img="/svg/PlumaWhite.svg"
                />
              </div>

              <div className="logoutDiv">
                <Link className="linkElement" to={"/login"}>
                  <button onClick={logout} className="logoutBtn">
                    <FaArrowRightFromBracket className="logoutIcon" /> Logout
                  </button>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
