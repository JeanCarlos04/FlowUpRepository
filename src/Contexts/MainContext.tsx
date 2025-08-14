import { createContext, useEffect, type ReactNode } from "react";
import { useState } from "react";
import type { Users } from "../Constants/Users";
import { type Post } from "../Constants/Post";
import useAddComment from "../Api/useAddComment";

type MainContextProps = {
  children: ReactNode;
};

type MainContextTypes = {
  setPost: React.Dispatch<React.SetStateAction<Post[]>>;
  users: Users[];
  post: Post[];
  handleNewPosts: (newPost: Post) => void;
  handleAddLike: (
    id: `${string}-${string}-${string}-${string}-${string}`,
    isComment: boolean
  ) => void;
  handleFollowUser: (targetUserId: string, follow: boolean) => void;
  handleAddComment: (
    id: `${string}-${string}-${string}-${string}-${string}`,
    comment: CommentType,
    isComment?: boolean
  ) => void;
  hideCreatePost: boolean;
  setHideCreatePost: React.Dispatch<React.SetStateAction<boolean>>;
  setShowAddCommentModal: React.Dispatch<React.SetStateAction<boolean>>;
  showAddCommentModal: boolean;
  setSelectedPost: React.Dispatch<React.SetStateAction<Post | undefined>>;
  selectedPost: Post | undefined;
  setShowProfileAside: React.Dispatch<React.SetStateAction<boolean>>;
  showProfileAside: boolean;
  setCurrentUser: React.Dispatch<React.SetStateAction<Users | null>>;
  currentUser: Users | null;
  setUserComments: React.Dispatch<React.SetStateAction<Post[]>>;
  setUserPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  userPosts: Post[];
  userComments: Post[];
  getAvatar: (userId: string, defaultUrl?: string) => string;
};

export type CommentType = NonNullable<Post["comments"]>[number];

const MainContextDefault = {
  users: [],
  post: [],
  setPost: () => {},
  handleNewPosts: () => {},
  handleAddLike: () => {},
  handleFollowUser: () => {},
  hideCreatePost: false,
  setHideCreatePost: () => {},
  setShowAddCommentModal: () => {},
  handleAddComment: () => {},
  showAddCommentModal: false,
  setSelectedPost: () => {},
  selectedPost: undefined,
  setShowProfileAside: () => {},
  showProfileAside: false,
  setCurrentUser: () => {},
  currentUser: null,
  setUserComments: () => {},
  setUserPosts: () => {},
  userComments: [],
  userPosts: [],
  getAvatar: (userId: string, defaultUrl = "/imgs/UsuarioNulo.webp"): string =>
    defaultUrl,
};

const MainContext = createContext<MainContextTypes>(MainContextDefault);

function MainContextProvider({ children }: MainContextProps) {
  const [hideCreatePost, setHideCreatePost] = useState(false);
  const [users, setUsers] = useState<Users[]>([]);
  const [post, setPost] = useState<Post[]>([]);
  const [showAddCommentModal, setShowAddCommentModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post>();
  const [showProfileAside, setShowProfileAside] = useState(false);
  const { addCommentToPostOnServer } = useAddComment();
  const [currentUser, setCurrentUser] = useState<Users | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userComments, setUserComments] = useState<Post[]>([]);

  const getAvatar = (userId: string, defaultUrl = "/imgs/UsuarioNulo.webp") => {
    if (currentUser?.id === userId && currentUser.avatar_url)
      return currentUser.avatar_url;
    const local = localStorage.getItem(`userAvatar_${userId}`);
    return local || defaultUrl;
  };

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setCurrentUser(null);
        return;
      }

      try {
        const res = await fetch("http://localhost:3001/api/profile/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          setCurrentUser(null);
          return;
        }

        const data = await res.json();

        // Intentamos cargar avatar guardado localmente para ese usuario
        const localAvatar = localStorage.getItem(`userAvatar_${data.id}`);
        if (localAvatar) {
          data.avatar_url = localAvatar;
        }

        setCurrentUser(data);
      } catch {
        setCurrentUser(null);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    if (currentUser?.avatar_url && currentUser.id) {
      localStorage.setItem(
        `userAvatar_${currentUser.id}`,
        currentUser.avatar_url
      );
    }
  }, [currentUser?.avatar_url, currentUser?.id]);

  useEffect(() => {
    setUsers([]);
  }, []);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("http://localhost:3001/api/posts");
        if (!res.ok) throw new Error("Error al obtener posts");
        const postsFromServer = await res.json();
        setPost(postsFromServer);
      } catch (error) {
        console.error(error);
      }
    }
    fetchPosts();
  }, []);

  const handleNewPosts = (newPost: Post) => {
    setHideCreatePost(false);
    setPost((prev) => [...prev, newPost]);
  };

  const handleAddLike = async (
    id: `${string}-${string}-${string}-${string}-${string}`,
    isComment: boolean = false,
    commentId?: string,
    replyId?: string
  ) => {
    try {
      const token = localStorage.getItem("token");

      const body: Record<string, any> = { isComment };
      if (commentId) body.commentId = commentId;
      if (replyId) body.replyId = replyId;

      const response = await fetch(
        `http://localhost:3001/api/posts/${id}/like`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al dar like");
      }

      const updatedPost = await response.json();

      setPost((prevPosts) =>
        prevPosts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleFollowUser = async (targetUserId: string, follow: boolean) => {
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(
        `http://localhost:3001/api/follow/${targetUserId}/follow`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ follow }),
        }
      );
      const data = await res.json();

      // Actualizar contexto para reflejar cambios en UI
      if (data.currentUser) {
        setCurrentUser((prev) =>
          prev
            ? { ...prev, following_count: data.currentUser.following_count }
            : prev
        );
      }
      // Opcional: actualizar target user en lista o perfil
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (
    id: `${string}-${string}-${string}-${string}-${string}`,
    newComment: CommentType
  ) => {
    try {
      const updatedPost = await addCommentToPostOnServer(id, newComment);

      if (!updatedPost) {
        console.error("No se recibió post actualizado");
        return;
      }

      setPost((prevPosts) =>
        prevPosts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        )
      );

      return updatedPost;
    } catch (error) {
      console.error("Error agregando comentario:", error);
    }
  };

  return (
    <MainContext.Provider
      value={{
        users,
        post,
        setPost,
        handleNewPosts,
        handleAddLike,
        handleFollowUser,
        handleAddComment,
        hideCreatePost,
        setHideCreatePost,
        setShowAddCommentModal,
        showAddCommentModal,
        setSelectedPost,
        selectedPost,
        setShowProfileAside,
        showProfileAside,
        setCurrentUser,
        currentUser,
        setUserComments,
        userComments,
        setUserPosts,
        userPosts,
        getAvatar,
      }}
    >
      {children}
    </MainContext.Provider>
  );
}

export { MainContext, MainContextProvider };
