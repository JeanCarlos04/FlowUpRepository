import type { Users } from "../Constants/Users";
import { useContextHook } from "../Hooks/useContextHook";
import { FaUserPlus } from "react-icons/fa6";

type FollowButton = {
  profileId: Users["_id"];
};

export default function FollowButton({ profileId }: FollowButton) {
  const { followUser, myProfile } = useContextHook();
  if (!myProfile) return;
  const followingUsers = myProfile.following.map((users) => users);
  const isFollowing = followingUsers.some((user) => user._id === profileId);

  return (
    <>
      {profileId !== myProfile._id && (
        <button
          onClick={() => followUser(profileId)}
          className={isFollowing ? "followingBtn" : `followBtn`}
        >
          {isFollowing ? (
            "Following"
          ) : (
            <>
              <FaUserPlus /> Follow
            </>
          )}
        </button>
      )}
    </>
  );
}
