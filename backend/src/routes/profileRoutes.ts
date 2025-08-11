import { Router, Response } from "express";
import { authenticateToken, AuthRequest } from "../middlewares/authMiddleware";
import { DataUser } from "../models/UsersModel";

const router = Router();

router.get(
  "/me",
  authenticateToken,
  async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) {
        res.status(401).json({ msg: "No autorizado" });
        return; // solo salgo, no devuelvo nada
      }

      const userId = req.user.id;
      const user = await DataUser.findById(userId).select("-password_hash");
      if (!user) {
        res.status(404).json({ msg: "Usuario no encontrado" });
        return; // solo salgo, no devuelvo nada
      }

      res.json(user); // llamada sin return
    } catch (error: unknown) {
      if (error instanceof Error) {
        res
          .status(500)
          .json({ msg: "Error en el servidor", error: error.message });
      } else {
        res.status(500).json({ msg: "Error inesperado en el servidor" });
      }
    }
  }
);

export default router;
