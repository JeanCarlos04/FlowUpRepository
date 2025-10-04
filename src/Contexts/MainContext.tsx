import { createContext, useEffect, type ReactNode } from "react";
import { useState } from "react";
import type { Users } from "../Constants/Users";
import { type Post } from "../Constants/Post";

type MainContextProps = {
  children: ReactNode;
};

type MainContextTypes = {
  users: Users[];
  post: Post[];
  setPost: React.Dispatch<React.SetStateAction<Post[]>>;
  setUsers: React.Dispatch<React.SetStateAction<Users[]>>;
  setMyProfile: React.Dispatch<React.SetStateAction<Users | undefined>>;
  myProfile: Users | undefined;
  token: string;
  addLikes: (postId: Post["_id"], isComment: boolean | undefined) => void;
  followUser: (userId: Users["_id"]) => void;
  setActiveModal: React.Dispatch<
    React.SetStateAction<{
      createPost: boolean;
      createReply: boolean;
      updateProfile: boolean;
      followsModal: boolean;
    }>
  >;
  activeModal: {
    createPost: boolean;
    createReply: boolean;
    updateProfile: boolean;
    followsModal: boolean;
  };
  setShowOptionModal: React.Dispatch<
    React.SetStateAction<Users["_id"] | undefined>
  >;
  showOptionModal: Users["_id"] | undefined;
  setToggleShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  toggleShowModal: boolean;
};

const MainContextDefault = {
  users: [],
  post: [],
  handleFollowUser: () => {},
  setPost: () => {},
  setUsers: () => {},
  setMyProfile: () => {},
  myProfile: undefined,
  token: "",
  addLikes: () => {},
  followUser: () => {},
  activeModal: {
    createPost: false,
    createReply: false,
    updateProfile: false,
    followsModal: false,
  },
  setActiveModal: () => {},
  setOpenedPost: () => {},
  openedPost: undefined,
  setShowOptionModal: () => {},
  showOptionModal: undefined,
  setToggleShowModal: () => {},
  toggleShowModal: false,
};

const MainContext = createContext<MainContextTypes>(MainContextDefault);

function MainContextProvider({ children }: MainContextProps) {
  const [users, setUsers] = useState<Users[]>([]);
  const [post, setPost] = useState<Post[]>([]);
  const [myProfile, setMyProfile] = useState<Users>();
  const [token, setToken] = useState("");
  const [activeModal, setActiveModal] = useState({
    createPost: false,
    createReply: false,
    updateProfile: false,
    followsModal: false,
  });
  const [showOptionModal, setShowOptionModal] = useState<Users["_id"]>();
  const [toggleShowModal, setToggleShowModal] = useState(false);

  useEffect(() => {
    const getToken = localStorage.getItem("token");
    if (getToken) {
      setToken(getToken);
    }

    fetch("http://localhost:3000/getPost")
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, []);

  useEffect(() => {
    if (token) {
      fetch("http://localhost:3000/getProfile", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setMyProfile(data.user));
    }
  }, [token]);

  const addLikes = async (
    postId: Post["_id"],
    isComment: boolean | undefined
  ) => {
    if (isComment) {
      const res = await fetch(`http://localhost:3000/likeComment/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: myProfile?._id }),
      });

      await res.json();
    } else {
      const res = await fetch(`http://localhost:3000/likePost/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: myProfile?._id }),
      });

      await res.json();
    }
  };

  const followUser = async (userId: Users["_id"]) => {
    if (userId === myProfile?._id) return console.log("Cannot follow myself");

    const res = await fetch(`http://localhost:3000/follow/${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ myUserId: myProfile?._id }),
    });

    await res.json();
  };

  return (
    <MainContext.Provider
      value={{
        users,
        token,
        post,
        setPost,
        setUsers,
        setMyProfile,
        myProfile,
        addLikes,
        followUser,
        setActiveModal,
        activeModal,
        setShowOptionModal,
        showOptionModal,
        setToggleShowModal,
        toggleShowModal,
      }}
    >
      {children}
    </MainContext.Provider>
  );
}

export { MainContext, MainContextProvider };
