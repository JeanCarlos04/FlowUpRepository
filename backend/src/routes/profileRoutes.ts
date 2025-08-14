// src/routes/profileRoutes.ts
import { Router, Response, Request, NextFunction } from "express";
import multer from "multer";
import path from "path";
import { authenticateToken } from "../middlewares/authMiddleware";
import { DataUser } from "../models/UsersModel";
import { getProfileData } from "../service/profileController";

const router = Router();

/** ✅ Tipo mínimo para el archivo subido (evita depender de Express.Multer.File) */
type MulterFile = {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  destination: string;
  filename: string;
  path: string;
  size: number;
};

/** ✅ Request con user (de tu auth) y file (de multer) */
type AuthedRequest = Request & {
  user?: { id: string };
  file?: MulterFile;
};

// ---------- Multer (uploads) ----------
const uploadsDir = path.resolve(process.cwd(), "uploads");

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ---------- Rutas de perfil ----------

// GET /api/profile/me
router.get(
  "/me",
  authenticateToken,
  async (
    req: AuthedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ msg: "No autorizado" });
        return;
      }
      const user = await DataUser.findById(req.user.id).select(
        "-password_hash"
      );
      if (!user) {
        res.status(404).json({ msg: "Usuario no encontrado" });
        return;
      }
      res.json(user);
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/profile/:userId
router.get(
  "/:userId",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await getProfileData(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/profile/upload-avatar
router.post(
  "/upload-avatar",
  authenticateToken,
  upload.single("avatar"),
  async (
    req: AuthedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ error: "No autorizado" });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: "No se subió ningún archivo" });
        return;
      }

      const avatarUrl = `/uploads/${req.file.filename}`;

      const updatedUser = await DataUser.findByIdAndUpdate(
        req.user.id,
        { avatar_url: avatarUrl },
        { new: true }
      ).select("-password_hash");

      if (!updatedUser) {
        res.status(404).json({ error: "Usuario no encontrado" });
        return;
      }

      res.json({ avatarUrl, user: updatedUser });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
