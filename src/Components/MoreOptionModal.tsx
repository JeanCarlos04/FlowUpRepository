import FollowButton from "./FollowButton";
import { FaEye } from "react-icons/fa6";
import type { Users } from "../Constants/Users";

type MoreOptionModalProps = {
  users: Users["_id"];
};

export default function MoreOptionModal({ users }: MoreOptionModalProps) {
  return (
    <>
      <div className="optionsLayout">
        <div className="optionsContainer">
          <button className="optionBtn">
            <span className="optionBtnText">
              View Profile <FaEye />
            </span>
          </button>

          <button className="optionBtn">
            <span className="optionBtnText">
              Follow <FollowButton profileId={users} />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
