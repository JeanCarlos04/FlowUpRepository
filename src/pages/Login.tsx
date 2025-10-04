import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <main className="main">
      <div className="container2">
        <header className="headerLogoContainer">
          <img className="logo1" src="/imgs/FlowUpLogo.webp" />
          <h1 className="logoTitle">FlowUp</h1>
        </header>
        <h2 className="h-log">Log in to your account</h2>

        <form className="inputs">
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="input-s"
            type="text"
            placeholder="Enter your email"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="input-s"
            type="password"
            placeholder="Enter your password"
          />
        </form>
        <div className="botones">
          <Link className="linkSignIn" to="/register">
            {" "}
            <button className="btn-sign">Sign In</button>
          </Link>

          <button className="btn-login" onClick={login}>
            Log In
          </button>
        </div>
      </div>
      <div className="container-end">
        <img className="logoContainer2" src="imgs/Logo2.png" />
        <h1 className="frase">
          Connect, share, and discover what inspires you. Join the community.
        </h1>
      </div>
    </main>
  );
}
