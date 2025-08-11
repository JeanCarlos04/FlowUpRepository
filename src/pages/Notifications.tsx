import { notifications } from "../Constants/NotificationTypes";

export default function Notifications() {
  return (
    <>
      <main>
        <section className="sectionNotification">
          <header className="headerNotification">
            <img src="/svg/Paper.svg" alt="PaperIcon" className="paper" />
            <h1>Notifications</h1>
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
                      @{notification.fromUser?.user_name}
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
      </main>
    </>
  );
}
