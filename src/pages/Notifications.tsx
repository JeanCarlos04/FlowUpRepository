import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import { Link } from "react-router-dom";
import { FaBell, FaDeleteLeft, FaBellSlash } from "react-icons/fa6";
import { useContextHook } from "../Hooks/useContextHook";
import { useEffect, useState } from "react";
import type { Notifications } from "../Constants/Notifications";
import EmpyMessage from "../Components/EmptyMessage";

export default function Notifications() {
  const width = useWidthHook();
  const { myProfile } = useContextHook();
  const [notifications, setNotifications] = useState<Notifications[]>([]);

  const deleteNotification = async (notiId: Notifications["_id"]) => {
    const res = await fetch(
      `http://localhost:3000/deleteNotification/${notiId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: myProfile?._id }),
      }
    );

    const data = await res.json();
    console.log(data);
    setNotifications(data);
  };

  useEffect(() => {
    fetch(`http://localhost:3000/getNotifications/${myProfile?._id}`)
      .then((res) => res.json())
      .then((data) => setNotifications(data));
  }, [myProfile?._id]);

  return (
    <>
      <div className="principalHomeContainer">
        <Nav />
        <div className="HomeContentContainer">
          <Aside />

          <main className="mainSection">
            <section className="sectionNotification">
              <header className="headerNotification">
                <FaBell className="notificationTitleIcon" />
                <h1 className="h1Notification">Notifications</h1>
              </header>
              {notifications.length > 0 ? (
                <>
                  {notifications.map((notification) => {
                    return (
                      <div
                        key={notification._id}
                        className="divContainerNotification"
                      >
                        <article className="articleNotification">
                          <img
                            className="imgNotification"
                            src={notification.sender?.avatar_url}
                          />
                          <div className="containerNotificationGeneral">
                            <h1 className="usernameNotification">
                              <Link
                                className="notificationLinkElement"
                                to={`/profile/${notification.toUser?._id}`}
                              >
                                @{notification.toUser?.username}
                              </Link>
                            </h1>
                            <p className="pNotification">
                              {notification.message}
                            </p>
                            <span className="spanNotification">
                              {new Date(
                                notification.createdAt
                              ).toLocaleString()}
                            </span>
                          </div>
                          <button
                            onClick={() => deleteNotification(notification._id)}
                            className="deleteNotification"
                          >
                            <FaDeleteLeft className="deleteNotiIcon" />
                          </button>
                        </article>
                      </div>
                    );
                  })}
                </>
              ) : (
                <div className="notificationEmpyMsg">
                  <EmpyMessage
                    Icon={FaBellSlash}
                    message="you don't have notifications yet"
                  />
                </div>
              )}
            </section>
            {width > 1024 ? <UsersRecommended /> : ""}
          </main>
        </div>
      </div>
    </>
  );
}
