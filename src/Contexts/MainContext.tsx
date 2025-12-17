import { createContext, useEffect, useRef, type ReactNode } from "react";
import { useState } from "react";
import type { Users } from "../Constants/Users";
import { type Post } from "../Constants/Post";
import socket from "../config/socket.io";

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
  setSearch: React.Dispatch<React.SetStateAction<searchObject>>;
  search: searchObject;
  setComments: React.Dispatch<React.SetStateAction<Post[]>>;
  comments: Post[];
  setReplies: React.Dispatch<React.SetStateAction<Post[]>>;
  replies: Post[];
  refreshUI: () => void;
};

const MainContextDefault = {
  users: [],
  post: [],
  handleFollowUser: () => {},
  setPost: () => {},
  setUsers: () => {},
  setMyProfile: () => {},
  myProfile: undefined,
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
  setSearch: () => {},
  search: {
    value: "",
    searchType: undefined,
  },
  setComments: () => {},
  comments: [],
  setReplies: () => {},
  replies: [],
  refreshUI: () => {},
};

type searchObject = {
  value: string;
  searchType: "chats" | "posts" | undefined;
};

const MainContext = createContext<MainContextTypes>(MainContextDefault);

function MainContextProvider({ children }: MainContextProps) {
  const [users, setUsers] = useState<Users[]>([]);
  const [post, setPost] = useState<Post[]>([]);
  const [myProfile, setMyProfile] = useState<Users>();
  const [activeModal, setActiveModal] = useState({
    createPost: false,
    createReply: false,
    updateProfile: false,
    followsModal: false,
  });
  const [showOptionModal, setShowOptionModal] = useState<Users["_id"]>();
  const [toggleShowModal, setToggleShowModal] = useState(false);
  const [search, setSearch] = useState<searchObject>({
    value: "",
    searchType: "posts",
  });
  const refTimeout = useRef<ReturnType<typeof setTimeout> | null | void>(null);
  const [comments, setComments] = useState<Post[]>([]);
  const [replies, setReplies] = useState<Post[]>([]);

  useEffect(() => {
    if (refTimeout.current)
      refTimeout.current = clearTimeout(refTimeout.current);

    if (search.searchType === "posts") {
      const params = new URLSearchParams();
      params.append("search", search.value);

      refTimeout.current = setTimeout(() => {
        fetch(`http://localhost:3000/getPost?${params.toString()}`)
          .then((res) => res.json())
          .then((data) => {
            setPost(data);
          });
      }, 600);
    }
  }, [search.value, search.searchType]);

  const refreshUI = () => {
    fetch("http://localhost:3000/getProfile", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setMyProfile(data));
  };

  useEffect(() => {
    if (!socket.connected) socket.connect();

    refreshUI();
  }, []);

  const addLikes = async (
    postId: Post["_id"],
    isComment: boolean | undefined
  ) => {
    if (myProfile) {
      setPost((prev) =>
        prev.map((post) => {
          if (post._id === postId && !post.likedBy.includes(myProfile._id)) {
            return { ...post, likes: post.likes + 1, likedBy: myProfile?._id };
          } else if (
            post._id === postId &&
            post.likedBy.includes(myProfile._id)
          ) {
            return { ...post, likes: post.likes - 1, likedBy: "" };
          } else {
            return post;
          }
        })
      );
    }

    if (isComment) {
      await fetch(`http://localhost:3000/likeComment/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: myProfile?._id }),
      });
    } else {
      await fetch(`http://localhost:3000/likePost/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: myProfile?._id }),
      });
    }
  };

  const followUser = async (userId: Users["_id"]) => {
    if (userId === myProfile?._id) return;

    await fetch(`http://localhost:3000/follow/${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ myUserId: myProfile?._id }),
    });

    refreshUI();
  };

  return (
    <MainContext.Provider
      value={{
        users,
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
        setSearch,
        search,
        comments,
        setComments,
        replies,
        setReplies,
        refreshUI,
      }}
    >
      {children}
    </MainContext.Provider>
  );
}

export { MainContext, MainContextProvider };
