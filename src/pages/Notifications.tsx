import { notifications } from "../Constants/NotificationTypes";
import Nav from "../Components/Nav";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import { users } from "../Constants/Users";
import useWidthHook from "../Hooks/useWidthHook";
import { Link } from "react-router-dom";

export default function Notifications() {
  const width = useWidthHook();

  return (
    <>
      <div className="principalHomeContainer">
        <Nav />
        <div className="HomeContentContainer">
          <Aside />

          <main className="mainSection">
            <section className="sectionNotification">
              <header className="headerNotification">
                <img src="/svg/Paper.svg" alt="PaperIcon" className="paper" />
                <div className="blueLineNotification">
                  <h1 className="h1Notification">Notifications</h1>
                </div>
              </header>
              {notifications.map((notification) => {
                return (
                  <div className="divContainerNotification">
                    <article className="articleNotification">
                      <img
                        className="imgNotification"
                        src={notification.fromUser?.avatar_url}
                      />
                      <div className="containerNotificationGeneral">
                        <h1 className="usernameNotification">
                          <Link
                            to={`/profile/${notification.fromUser?.user_name}`}
                          >
                            @{notification.fromUser?.user_name}
                          </Link>
                        </h1>
                        <p className="pNotification">{notification.message}</p>
                        <span className="spanNotification">
                          {notification.creation_date.toLocaleString()}
                        </span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </section>
            {width > 1024 ? <UsersRecommended users={users} /> : ""}
          </main>
        </div>
      </div>
    </>
  );
}
