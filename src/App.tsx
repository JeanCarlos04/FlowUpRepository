import { Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { lazy, Suspense } from "react";
import "./Styles/Home.css";
import "./Styles/Login.css";
import "./Styles/Register.css";
import "./Styles/ComponentsStyle/Nav.css";
import "./Styles/ComponentsStyle/Aside.css";
import "./Styles/ComponentsStyle/Post.css";
import "./Styles/ComponentsStyle/UsersRecommended.css";
import "./Styles/Responsive/HomeResponsive.css";
import "./Styles/Responsive/NavResponsive.css";
import "./Styles/Responsive/PostResponsive.css";
import "./Styles/ComponentsStyle/UsersProfile.css";
import "./Styles/Responsive/Profile.css";
import "./Styles/ComponentsStyle/CreatePost.css";
import "./Styles/ComponentsStyle/AddComment.css";
import "./Styles/ComponentsStyle/UpdateProfile.css";
import "./Styles/ComponentsStyle/OpenPost.css";
import "./Styles/ComponentsStyle/CommentReplies.css";
import "./Styles/ComponentsStyle/EmptyMessage.css";
import "./Styles/Notifications.css";
import "./Styles/ComponentsStyle/ShowFollows.css";
import "./Styles/ComponentsStyle/MoreOption.css";
import "./Styles/Messages.css";
import "./Styles/Responsive/MessageResponsive.css";
import "./Styles/Responsive/NotificationResponsive.css";
import "./Styles/Responsive/LoginResponsive.css";

const Home = lazy(() => import("./pages/Home"));
const Profile = lazy(() => import("./pages/Profile"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const OpenedPost = lazy(() => import("./Components/OpenPost"));
const Notifications = lazy(() => import("./pages/Notifications"));
const Messages = lazy(() => import("./pages/Messages"));

function App() {
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case "/": {
        document.title = "FlowUp | Home";
        break;
      }
      case "/profile": {
        document.title = "FlowUp | My profile";
        break;
      }
      case "/register": {
        document.title = "FlowUp | Register";
        break;
      }
      case "/login": {
        document.title = "FlowUp | Login";
        break;
      }
    }
  }, [location]);

  return (
    <div className="AppContainer">
      <Suspense
        fallback={
          <main className="loadingMain">
            <div className="loadingContainer">
              <div className="loadingSubContainer">
                <h1 className="loadingTitle">Loading FlowUp</h1>
                <div className="pointsDiv">
                  <span className="suspensivePoints">.</span>
                  <span className="suspensivePoints">.</span>
                  <span className="suspensivePoints">.</span>
                </div>
              </div>
              <div className="loadingBar"></div>
            </div>
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/post/:postId" element={<OpenedPost />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/messages/chat/:userId" element={<Messages />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
