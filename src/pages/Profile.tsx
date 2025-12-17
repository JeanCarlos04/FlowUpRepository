import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import { type Users } from "../Constants/Users";
import UsersProfile from "../Components/UsersProfile";
import useWidthHook from "../Hooks/useWidthHook";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Profile() {
  const width = useWidthHook();
  const { userId } = useParams();
  const [foundedProfile, setFoundedProfile] = useState<Users>();

  useEffect(() => {
    const getusers = async () => {
      const res = await fetch(`http://localhost:3000/getUsersById/${userId}`);
      const user = await res.json();
      setFoundedProfile(user);
    };

    getusers();
  }, [userId]);

  return (
    <div className="principalHomeContainer">
      <Nav />
      <div className="HomeContentContainer">
        <Aside />

        <main className="mainSection">
          <div className="postContainerDiv">
            <UsersProfile profile={foundedProfile} />
          </div>

          {width > 1024 ? <UsersRecommended /> : null}
        </main>
      </div>
    </div>
  );
}
