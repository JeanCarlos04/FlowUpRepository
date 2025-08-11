import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type RegisterFormInputs = {
  email: string;
  user_name: string;
  password: string;
};

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInputs>();

  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        alert("Registro exitoso. Ahora inicia sesión.");
        navigate("/login");
      } else {
        alert(result.msg || "Error en el registro");
      }
    } catch {
      alert("Error en la conexión con el servidor");
    }
  };

  return (
    <>
      <main className="main-r">
        <div className="container-r">
          <header className="headerLogoContainer-r">
            <img className="logo2" src="/imgs/FlowUpLogo.webp" />
            <h1 className="logoTitle-r">FlowUp</h1>
          </header>
          <h2 className="h-log">Create your account</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="inputs-r">
            <input
              className="input-sr"
              type="email"
              placeholder="Enter your Email"
              {...register("email", { required: "El email es obligatorio" })}
            />
            {errors.email && (
              <p style={{ color: "red" }}>{errors.email.message}</p>
            )}

            <input
              className="input-sr"
              type="text"
              placeholder="Enter your username"
              {...register("user_name", {
                required: "El nombre de usuario es obligatorio",
              })}
            />
            {errors.user_name && (
              <p style={{ color: "red" }}>{errors.user_name.message}</p>
            )}

            <input
              className="input-sr"
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "La contraseña es obligatoria",
              })}
            />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password.message}</p>
            )}

            <div className="botones-r">
              <button
                className="btn-sign-r"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registrando..." : "Sign In"}
              </button>
            </div>
          </form>
        </div>
        <div className="container-end-r">
          <img className="logoContainer2" src="imgs/Logo2.png" />
          <h1 className="frase">
            Connect, share, and discover what inspires you. Join the community.
          </h1>
        </div>
      </main>
    </>
  );
}
