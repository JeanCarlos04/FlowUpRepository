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
  handleFollowUser: (
    id: `${string}-${string}-${string}-${string}-${string}`,
    isComment: boolean
  ) => void;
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

  function updateCommentsRecursively(
    comments: Post[] | undefined,
    id: `${string}-${string}-${string}-${string}-${string}`,
    updater: (comment: Post) => Post
  ): Post[] | undefined {
    if (!comments) return comments;

    return comments.map((comment) => {
      if (comment._id === id) {
        return updater(comment);
      }

      return {
        ...comment,
        comments: updateCommentsRecursively(comment.comments, id, updater),
        replies: updateCommentsRecursively(comment.replies, id, updater),
      };
    });
  }

  const handleAddLike = (
    id: `${string}-${string}-${string}-${string}-${string}`
  ) => {
    setPost((prevPosts) =>
      prevPosts.map((post) => {
        if (post._id === id) {
          return {
            ...post,
            likes: post.is_liked_by_current_user
              ? post.likes - 1
              : post.likes + 1,
            is_liked_by_current_user: !post.is_liked_by_current_user,
          };
        }

        return {
          ...post,
          comments: updateCommentsRecursively(post.comments, id, (comment) => ({
            ...comment,
            likes: comment.is_liked_by_current_user
              ? comment.likes - 1
              : comment.likes + 1,
            is_liked_by_current_user: !comment.is_liked_by_current_user,
          })),
        };
      })
    );
  };

  const handleFollowUser = (
    id: `${string}-${string}-${string}-${string}-${string}`
  ) => {
    setPost((prevPosts) =>
      prevPosts.map((post) => {
        if (post._id === id) {
          return {
            ...post,
            user: {
              ...post.user,
              is_following: !post.user.is_following,
            },
          };
        }

        return {
          ...post,
          comments: updateCommentsRecursively(post.comments, id, (comment) => ({
            ...comment,
            user: {
              ...comment.user,
              is_following: !comment.user.is_following,
            },
          })),
        };
      })
    );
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
      }}
    >
      {children}
    </MainContext.Provider>
  );
}

export { MainContext, MainContextProvider };
