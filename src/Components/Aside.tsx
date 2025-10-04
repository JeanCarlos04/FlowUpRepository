import { Link } from "react-router-dom";
import useWidthHook from "../Hooks/useWidthHook";
import BlueButton from "../Components/BlueButton";
import { useContextHook } from "../Hooks/useContextHook";
import { FaArrowRightFromBracket } from "react-icons/fa6";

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
    localStorage.removeItem("token");
  };

  return (
    <>
      {width > 1024 || showAside ? (
        <div className="principalAsideContainer">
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

              {/* <Link className="linkNavigator" to={"/profile"}>
                <img
                  alt="Magnifyinh glass icon"
                  className="asideIconImg"
                  src="/svg/LupaWhite.svg"
                />{" "}
                Explore
              </Link> */}

              <Link className="linkNavigator" to={"/notifications"}>
                <img
                  alt="Bell icon"
                  className="asideIconImg"
                  src="/svg/BellWhite.svg"
                />{" "}
                Notifications
              </Link>
            </nav>

            <div className="newPostContainer">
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
          </aside>
        </div>
      ) : null}
    </>
  );
}
