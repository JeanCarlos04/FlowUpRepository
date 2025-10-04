import jwt from "jsonwebtoken";
import UserSchema from "../models/UserSchema.ts";

export const authAccess = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  try {
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) return res.status(400).json({ mesage: "Invalidate token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await UserSchema.findById(decoded.id).populate([
      "followers",
      "following",
    ]);

    if (!user) return res.status(404).json({ mesage: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    res.json(err);
  }
};
