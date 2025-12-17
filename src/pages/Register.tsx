import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { LoginFormType } from "./Login";
import { Link } from "react-router-dom";
import useWidthHook from "../Hooks/useWidthHook";

type RegisterFormType = LoginFormType & {
  username: string;
};

export default function Register() {
  const navigate = useNavigate();
  const width = useWidthHook();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormType>();

  const handleRegister = async (data: RegisterFormType) => {
    const { username, email, password } = data;

    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      if (res.ok) {
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <main className="main-r">
        {width > 1024 && (
          <div className="container-end">
            <img className="logoContainer2" src="imgs/Logo2.png" />
            <h1 className="frase">
              Connect, share, and discover what inspires you. Join the
              community.
            </h1>
          </div>
        )}

        <section className="container-r">
          <header className="headerLogoContainer-r">
            <img className="logo2" src="/imgs/FlowUpLogo.webp" />
            <h1 className="logoTitle-r">FlowUp</h1>
          </header>
          <h2 className="h-log">Create your account</h2>

          <form onSubmit={handleSubmit(handleRegister)} className="inputs-r">
            <input
              autoComplete="username"
              {...register("username", { required: "This field is required" })}
              className="input-sr"
              type="text"
              placeholder="Enter your Username"
            />
            <span>{errors.username?.message}</span>
            <input
              autoComplete="email"
              {...register("email", { required: "This field is required" })}
              className="input-sr"
              type="email"
              placeholder="Enter your email"
            />{" "}
            <span>{errors.email?.message}</span>
            <input
              autoComplete="new-password"
              {...register("password", { required: "This field is required" })}
              className="input-sr"
              type="password"
              placeholder="Enter your password"
            />{" "}
            <span>{errors.password?.message}</span>
            <button className="btn-sign-r">Sign In</button>
            <p className="linkSignIn">
              Do you have an account?{" "}
              <Link className="signIn" to="/login">
                Log in
              </Link>
            </p>
          </form>
        </section>
      </main>
    </>
  );
}
