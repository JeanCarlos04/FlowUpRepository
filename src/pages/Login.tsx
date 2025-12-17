import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import useWidthHook from "../Hooks/useWidthHook";
import { useContextHook } from "../Hooks/useContextHook";

export type LoginFormType = {
  email: string;
  password: string;
};

export default function Login() {
  const navigate = useNavigate();
  const { refreshUI } = useContextHook();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>();
  const width = useWidthHook();

  const handleLogin = async (data: LoginFormType) => {
    const { email, password } = data;

    try {
      const res = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ email: email, password: password }),
        credentials: "include",
      });

      if (res.ok) {
        navigate("/");
        refreshUI();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="main-r">
      {width > 1024 && (
        <div className="container-end">
          <img className="logoContainer2" src="imgs/Logo2.png" />
          <h1 className="frase">
            Connect, share, and discover what inspires you. Join the community.
          </h1>
        </div>
      )}

      <section className="container-r">
        <header className="headerLogoContainer-r">
          <img className="logo2" src="/imgs/FlowUpLogo.webp" />
          <h1 className="logoTitle-r">FlowUp</h1>
        </header>

        <h2 className="h-log">Log in to your account</h2>

        <form onSubmit={handleSubmit(handleLogin)} className="inputs-r">
          <input
            autoComplete="email"
            {...register("email", { required: "This field is required" })}
            className="input-sr"
            type="email"
            placeholder="Enter your email"
          />
          <span>{errors.email?.message}</span>

          <input
            autoComplete="current-password"
            {...register("password", { required: "This field is required" })}
            className="input-sr"
            type="password"
            placeholder="Enter your password"
          />
          <span>{errors.password?.message}</span>

          <button className="btn-sign-r">Log In</button>

          <p className="linkSignIn">
            Doesn't have an account?{" "}
            <Link className="signIn" to="/register">
              Sign In
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
