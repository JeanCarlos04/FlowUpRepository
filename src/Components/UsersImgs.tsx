import { useContextHook } from "../Hooks/useContextHook";
import { FaImage } from "react-icons/fa6";
import EmpyMessage from "./EmptyMessage";

function UsersImgs() {
  const { myProfile } = useContextHook();

  return (
    <>
      {myProfile?.media && myProfile?.media.length > 0 ? (
        <div className="usersMediaContainer">
          {myProfile?.media.map((imgs) => {
            return (
              <>
                <div className="usersImgsMedia">
                  <img
                    className="usersMediaImgs"
                    src={`http://localhost:3000/uploads/${imgs}`}
                  />
                </div>
              </>
            );
          })}
        </div>
      ) : (
        <div className="noInfoDiv">
          <EmpyMessage Icon={FaImage} message="There isn't post yet." />
        </div>
      )}
    </>
  );
}

export default UsersImgs;
