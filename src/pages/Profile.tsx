import Nav from "../Components/Nav";
import UsersProfile from "../Components/UsersProfile";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import { users } from "../Constants/Users";
import { useContextHook } from "../Hooks/useContextHook";
import useWidthHook from "../Hooks/useWidthHook";

export default function Profile() {
  const width = useWidthHook();
  const { currentUser } = useContextHook();

  return (
    <div className="principalHomeContainer">
      <Nav />
      <div className="HomeContentContainer">
        <Aside />

        <main className="mainSection">
          <div className="postContainerDiv">
            <UsersProfile userId={currentUser?._id} />
          </div>

          {width > 1024 ? <UsersRecommended users={users} /> : ""}
        </main>
      </div>
    </div>
  );
}
