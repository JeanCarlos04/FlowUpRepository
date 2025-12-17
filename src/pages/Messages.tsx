import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import { Link, useParams } from "react-router-dom";
import { FaPaperPlane, FaAngleLeft, FaReply, FaXmark } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import socket from "../config/socket.io";
import { useContextHook } from "../Hooks/useContextHook";
import type { ChatsType } from "../Constants/Chats";
import type { MessagesType } from "../Constants/Messages";
import type { Users } from "../Constants/Users";

type FormTypeMessages = {
  message: string;
};

type ShowReplyType = {
  show: boolean;
  messageId?: MessagesType["_id"];
};

function Messages() {
  const width = useWidthHook();
  const { userId } = useParams();
  const [chat, setChat] = useState<ChatsType>();
  const { myProfile, search } = useContextHook();
  const [messages, setMessages] = useState<MessagesType[]>([]);
  const [chats, setChats] = useState<ChatsType[]>([]);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [messageToReply, setMessageToReply] = useState<MessagesType>();
  const [userWithoutChat, setUserWithoutChat] = useState<Users>();
  const [showReplyBtn, setShowReplyBtn] = useState<ShowReplyType>({
    show: false,
    messageId: "",
  });
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<FormTypeMessages>();

  useEffect(() => {
    divRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    fetch(`http://localhost:3000/chats/get/${myProfile?._id}`)
      .then((res) => res.json())
      .then((data) => setChats(data));

    socket.on("returnMessage", (dataMsg: MessagesType) => {
      setMessages((prev) => [...prev, dataMsg]);
    });

    socket.on("returnChat", (foundedChat) => {
      setChats((prev) =>
        prev.map((chat) => (chat._id === foundedChat._id ? foundedChat : chat))
      );
    });

    return () => {
      socket.off("returnMessage");
      socket.off("returnChat");
    };
  }, [myProfile?._id]);

  const urlPath = window.location.pathname;

  useEffect(() => {
    if (!userId || !myProfile) return;

    const loadChat = async () => {
      const resChat = await fetch(
        `http://localhost:3000/chats/getIndividual/${myProfile?._id}/${userId}`
      );

      const dataChat = await resChat.json();
      if (!dataChat) {
        fetch(`http://localhost:3000/getUsersById/${userId}`)
          .then((res) => res.json())
          .then((userData) => setUserWithoutChat(userData));
      } else {
        setChat(dataChat);

        const resMsg = await fetch(
          `http://localhost:3000/messages/get/${dataChat._id}`
        );

        const dataMsg = await resMsg.json();
        setMessages(dataMsg);
      }
    };

    loadChat();
  }, [userId, myProfile]);

  const submit = async (data: FormTypeMessages) => {
    const { message } = data;

    const messageData = {
      _id: chat?._id,
      message: message,
      sender_id: myProfile?._id,
      receive: chat?.user_2 ?? userWithoutChat?._id,
      replyingTo: messageToReply?._id,
    };

    socket.emit("sendMessage", messageData);
  };

  const filteredChats = chats.filter((chat) => {
    const talkingTo = handleTalkingTo(myProfile?._id, chat);

    return talkingTo.user_alias
      .toLowerCase()
      .includes(search.value.toLowerCase());
  });

  const handleGetDate = (
    messageDate: Date,
    lastMessageAside?: boolean | undefined
  ) => {
    const msgDate = new Date(messageDate);
    const today = new Date();
    const lastMessageDate = new Date();

    const d1 = new Date(
      msgDate.getFullYear(),
      msgDate.getMonth(),
      msgDate.getDate()
    );

    const d2 = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const difference = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24);

    const messageAsideDay = new Date(
      lastMessageDate.getFullYear(),
      lastMessageDate.getMonth(),
      lastMessageDate.getDate()
    );

    const asideDifferenceDate =
      (d1.getTime() - messageAsideDay.getTime()) / (100 * 60 * 60 * 24);

    if (lastMessageAside && asideDifferenceDate === 0) {
      return new Date(messageDate).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      if (difference === 0) return "Hoy";
    }

    if (difference === 1) return "Ayer";
    if (difference < 7) return `Hace ${difference} días`;
    if (difference > 7) return new Date(messageDate).toLocaleDateString();

    return msgDate.toLocaleDateString("es-ES");
  };

  const profile =
    myProfile?._id === chat?.user_1._id ? chat?.user_2 : chat?.user_1;

  function handleTalkingTo(myId: Users["_id"] | undefined, chat: ChatsType) {
    return myId === chat.user_1._id ? chat.user_2 : chat.user_1;
  }

  let lastDateShown = "";

  return (
    <>
      <div className="principalHomeContainer">
        <Nav />
        <div className="HomeContentContainer">
          <Aside />

          <main className="mainSection">
            {(width > 767 || urlPath === "/messages") && (
              <aside className="messagesAside">
                <header className="messageAsideHeader">
                  <h1 className="messagesAsideTitle">Chats</h1>
                </header>
                {filteredChats.map((chat) => {
                  const talkingTo = handleTalkingTo(myProfile?._id, chat);
                  return (
                    <Link
                      className="linkElement"
                      key={chat._id}
                      to={`/messages/chat/${talkingTo._id}`}
                    >
                      <article className="messageAsideChat" key={chat._id}>
                        <img
                          className="messageAsideImg"
                          src={`http://localhost:3000/uploads/${talkingTo.avatar_url}`}
                        />
                        <div className="messageAsideChatDiv">
                          <div className="messageAsideUserInfo">
                            <h2 className="messageAsideUsername">
                              {talkingTo.user_alias}
                            </h2>
                            <p className="messageAsideLastMessage">
                              {chat.lastMessage}
                            </p>
                          </div>
                          <div>
                            <p className="lastMessageDate">
                              {handleGetDate(chat.lastMessageDate, true)}
                            </p>
                          </div>
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </aside>
            )}

            {(width > 767 || urlPath.includes("/messages/chat")) && (
              <section className="messagesSection">
                {(chat || userWithoutChat) && (
                  <>
                    <header className="messagesSectionHeader">
                      <div className="messageHeaderUser">
                        <img
                          className="messagesUserProfile"
                          src={`http://localhost:3000/uploads/${
                            profile?.avatar_url ?? userWithoutChat?.avatar_url
                          }`}
                        />
                        <h2 className="messagesUsername">
                          {profile?.username ?? userWithoutChat?.username}
                        </h2>
                      </div>
                      {width < 768 && (
                        <Link className="linkElement" to={"/messages"}>
                          <FaAngleLeft className="returnToChatList" />
                        </Link>
                      )}
                    </header>
                    <div className="messagesSectionDivisor">
                      {messages.map((msg) => {
                        const currentDate = handleGetDate(msg.createdAt);
                        const showDate = currentDate !== lastDateShown;
                        lastDateShown = currentDate;

                        return (
                          <div
                            key={msg._id}
                            className={`messagesTextContainer`}
                          >
                            {showDate && (
                              <p className="messagesDateSeparator">
                                {currentDate}
                              </p>
                            )}
                            <div
                              onClick={() => setMessageToReply(msg)}
                              onMouseEnter={() =>
                                setShowReplyBtn({
                                  show: true,
                                  messageId: msg._id,
                                })
                              }
                              onMouseLeave={() =>
                                setShowReplyBtn({ show: false })
                              }
                              className={`${
                                msg.sender_id._id === myProfile?._id
                                  ? "myTextClass"
                                  : `otherPersonTextClass`
                              } messagesTextDivisor`}
                            >
                              {msg.replyingTo && (
                                <div className="repliedMsg">
                                  <h2 className="replyingToUser">
                                    {msg.replyingTo.sender_id.username}
                                  </h2>
                                  <p className="messageP">
                                    {msg?.replyingTo?.message}
                                  </p>
                                </div>
                              )}{" "}
                              <div
                                className={`${
                                  msg.sender_id._id === myProfile?._id
                                    ? "myReplyMssgContainer"
                                    : `otherReplyMssgContainer`
                                } `}
                              >
                                {showReplyBtn.show &&
                                  showReplyBtn.messageId === msg._id && (
                                    <FaReply className="replyMessageIcon" />
                                  )}
                                <div
                                  key={msg._id}
                                  className={`${
                                    msg.sender_id._id === myProfile?._id
                                      ? "myTextClassBg"
                                      : `otherPersonTextClassBg`
                                  } messagesText`}
                                >
                                  {" "}
                                  <p className="messageP" key={msg._id}>
                                    {msg.message}
                                  </p>
                                  <p className="messagesTime">
                                    {new Date(msg.createdAt).toLocaleTimeString(
                                      [],
                                      {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                      }
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={divRef}></div>
                    </div>
                    <div>
                      {messageToReply && (
                        <article className="repliedMessageArticle">
                          <div className="repliedMessageTitleDiv">
                            <h2 className="replyingToTitle">
                              Replying to{" "}
                              {messageToReply.sender_id._id === myProfile?._id
                                ? "myself"
                                : ""}
                            </h2>
                            <p className="replyingMessage">
                              {messageToReply?.message}
                            </p>
                          </div>
                          <div onClick={() => setMessageToReply(undefined)}>
                            <FaXmark className="repliedMessageClose" />
                          </div>
                        </article>
                      )}

                      <form
                        onSubmit={handleSubmit(submit)}
                        className="messagesSectionForm"
                      >
                        <input
                          {...register("message", {
                            required: "Write a message before send it",
                          })}
                          placeholder="Send a message! "
                          className="messagesSectionInput"
                        ></input>
                        <button className="messagesSectionButton">
                          <FaPaperPlane />
                        </button>
                      </form>
                    </div>
                    {errors.message?.message && (
                      <h2>{errors.message?.message}</h2>
                    )}
                  </>
                )}
              </section>
            )}

            {width > 1024 ? <UsersRecommended /> : null}
          </main>
        </div>
      </div>
    </>
  );
}

export default Messages;
