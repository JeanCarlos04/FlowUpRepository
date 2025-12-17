import jwt from "jsonwebtoken";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

export const authAccess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { token } = req.cookies;

    if (!token) return res.status(400).json({ mesage: "Not token provided" });

    jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
      if (err)
        return res.status(400).json({ mesage: "Error to authenticate token" });
      req.user = decoded.id;
      next();
    });
  } catch (err) {
    res.json(err);
  }
};
