import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

type LoginFormInputs = {
  email: string;
  password: string;
};

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();

  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        localStorage.setItem("token", result.token);
        navigate("/profile");
      } else {
        alert(result.msg || "Error en login");
      }
    } catch (error) {
      console.error("Error en login:", error);
      alert("Error en la conexión con el servidor");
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

        <form onSubmit={handleSubmit(onSubmit)} className="inputs">
          <input
            className="input-s"
            type="email"
            placeholder="Enter your email"
            {...register("email", { required: "El email es obligatorio" })}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}

          <input
            className="input-s"
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "La contraseña es obligatoria",
            })}
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}

          <div className="botones">
            <Link className="linkSignIn" to="/register">
              <button type="button" className="btn-sign">
                Sign In
              </button>
            </Link>

            <button className="btn-login" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Log In"}
            </button>
          </div>
        </form>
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
