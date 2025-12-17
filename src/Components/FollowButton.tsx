import type { Users } from "../Constants/Users";
import { useContextHook } from "../Hooks/useContextHook";
import { FaUserPlus, FaUserCheck } from "react-icons/fa6";

type FollowButton = {
  profileId: Users["_id"];
  buttonWidth?: string;
  buttonHeight?: string;
  img?: string;
  imgSize?: string;
  paddingInline?: string;
  altImg?: string;
  radius?: string;
  backgroundColor?: string;
  onClick?: () => void;
  setActiveTab?: React.Dispatch<React.SetStateAction<"yourPage" | "following">>;
  tabValue?: "yourPage" | "following";
  isActive?: boolean;
  border?: string;
  textSize?: string;
};

export default function FollowButton({
  profileId,
  border,
  buttonHeight,
  buttonWidth,
  paddingInline,
  radius,
  textSize,
}: FollowButton) {
  const { followUser, myProfile } = useContextHook();
  if (!myProfile || profileId === myProfile._id) return;

  return (
    <>
      <button
        style={{
          justifyContent: "center",
          borderRadius: radius,
          width: buttonWidth,
          height: buttonHeight,
          paddingInline: paddingInline,
          border: border,
          fontSize: textSize,
        }}
        onClick={() => followUser(profileId)}
        className={
          myProfile.following?.toString().includes(profileId)
            ? "followingBtn"
            : `followBtn`
        }
      >
        {myProfile?.following?.toString().includes(profileId) ? (
          <>
            {" "}
            <FaUserCheck /> Following
          </>
        ) : (
          <>
            <FaUserPlus /> Follow
          </>
        )}
      </button>
    </>
  );
}
