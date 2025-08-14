import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface JwtPayload {
  id: string;
  user_name: string;
  email: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];

  if (!token) {
    res.status(401).json({ msg: "No se proporcionó token de autorización" });
    return;
  }

  if (!process.env.JWT_SECRET) {
    res
      .status(500)
      .json({ msg: "JWT_SECRET no está configurado en el servidor" });
    return;
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      res.status(403).json({ msg: "Token inválido o expirado" });
      return;
    }

    req.user = decoded as JwtPayload;
    next();
  });
};
