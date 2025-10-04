import { useState } from "react";
import { useContextHook } from "../Hooks/useContextHook";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUsers } = useContextHook();
  const navigate = useNavigate();

  const register = async () => {
    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      setUsers((prev) => [...prev, data]);
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <main className="main-r">
        <div className="container-end">
          <img className="logoContainer2" src="imgs/Logo2.png" />
          <h1 className="frase">
            Connect, share, and discover what inspires you. Join the community.
          </h1>
        </div>
        <div className="container-r">
          <header className="headerLogoContainer-r">
            <img className="logo2" src="/imgs/FlowUpLogo.webp" />
            <h1 className="logoTitle-r">FlowUp</h1>
          </header>
          <h2 className="h-log">Create your account</h2>

          <form onSubmit={(e) => e.preventDefault()} className="inputs-r">
            <input
              onChange={(e) => setUsername(e.target.value)}
              className="input-sr"
              type="text"
              placeholder="Enter your Username"
            />

            <input
              onChange={(e) => setEmail(e.target.value)}
              className="input-sr"
              type="email"
              placeholder="Enter your email"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              className="input-sr"
              type="password"
              placeholder="Enter your password"
            />
            <div className="botones-r">
              <button onClick={register} className="btn-sign-r">
                Sign In
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
