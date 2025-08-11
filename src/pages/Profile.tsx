import { useEffect, useState } from "react";
import Nav from "../Components/Nav";
import UsersProfile from "../Components/UsersProfile";
import Aside from "../Components/Aside";
import UsersRecommended from "../Components/UsersRecommended";
import { users } from "../Constants/Users";

import useWidthHook from "../Hooks/useWidthHook";

type User = {
  user_name: string;
  alias_user: string;
  email: string;
  avatar_url: string;
  bio: string;
  // añade más campos si quieres mostrar
};

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const width = useWidthHook();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No estás autenticado");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:3001/api/profile/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.msg || "Error al obtener perfil");
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p>Cargando perfil...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!user) return null;

  return (
    <div className="principalHomeContainer">
      <Nav />
      <div className="HomeContentContainer">
        <Aside />

        <main className="mainSection">
          <div className="postContainerDiv">
            <UsersProfile userData={user} />
          </div>

          {width > 1024 ? <UsersRecommended users={users} /> : ""}
        </main>
      </div>
    </div>
  );
}
