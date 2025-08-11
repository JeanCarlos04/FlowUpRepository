import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import Post from "../Components/Posts";
import UsersRecommended from "../Components/UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import BlueButton from "../Components/BlueButton";
import { users } from "../Constants/Users";
import { useContextHook } from "../Hooks/useContextHook";
import CrearPost from "../Components/CreatePosts";
// import { posts } from "../Constants/Post";
import AsideProfile from "../Components/AsideProfile";

export default function Home() {
  const { hideCreatePost, post, showProfileAside } = useContextHook();
  const width = useWidthHook();

  return (
    <div className="principalHomeContainer">
      <Nav />
      <div className="HomeContentContainer">
        <Aside />

        <main className="mainSection">
          <section className="sectionPrincipalPosts">
            <header className="headerContainer">
              <BlueButton
                buttonWidth="auto"
                buttonHeight="35px"
                textSize={width > 768 ? "18px" : "15px"}
                text="Your Page"
                paddingInline={width > 768 ? "20px" : "15px"}
              />
              <BlueButton
                buttonWidth="auto"
                buttonHeight="35px"
                textSize={width > 768 ? "18px" : "15px"}
                text="Following"
                paddingInline="20px"
              />
              <BlueButton
                buttonWidth="auto"
                buttonHeight="35px"
                textSize={width > 768 ? "18px" : "15px"}
                text="Topics"
                paddingInline="20px"
              />
            </header>

            <Post posts={post} />
          </section>
          {width > 1024 && showProfileAside === false ? (
            <UsersRecommended users={users} />
          ) : null}
          {showProfileAside && <AsideProfile />}
        </main>
        {hideCreatePost && <CrearPost />}
      </div>
    </div>
  );
}
