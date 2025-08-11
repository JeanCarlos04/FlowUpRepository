import { Router, type RequestHandler } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { DataUser } from "../models/UsersModel";

const router = Router();

// Registro de nuevo usuario
const registerUser: RequestHandler = async (req, res) => {
  try {
    const { user_name, email, password } = req.body;

    if (!user_name || !email || !password) {
      res.status(400).json({ msg: "Todos los campos son requeridos" });
      return;
    }

    const existingUser = await DataUser.findOne({ email });
    if (existingUser) {
      res.status(400).json({ msg: "El usuario ya existe" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new DataUser({
      user_name,
      user: user_name, // Asignamos user igual a user_name
      email,
      password_hash: hashedPassword,
      created_at: new Date(),
      avatar_url: "defaultAvatar.jpg",
      bio: "",
      location: "",
      banner_url: "",
      followers_count: 0,
      following_count: 0,
      posts_count: 0,
      is_private: false,
      is_following: false,
      is_verified: false,
      reputation: 0,
    });

    await newUser.save();

    res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error en el servidor", error: (error as Error).message });
  }
};

// Login de usuario
const loginUser: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ msg: "Todos los campos son requeridos" });
      return;
    }

    const user = await DataUser.findOne({ email });
    if (!user) {
      res.status(400).json({ msg: "Usuario no encontrado" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      res.status(400).json({ msg: "Contraseña incorrecta" });
      return;
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no está definido en el .env");
    }

    const token = jwt.sign(
      {
        id: user._id,
        user_name: user.user_name,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // OBJETO PARA EL FRONTEND
    const frontendUser = {
      id: user._id.toString(), // id string como en tu tipo
      user: user.user, // user del esquema
      user_name: user.user_name, // user_name del esquema
      avatar_url: user.avatar_url || "defaultAvatar.jpg",
      is_verified: user.is_verified ?? false,
      bio: user.bio ?? "",
      location: user.location ?? "",
      banner_url: user.banner_url ?? "",
      followers_count: user.followers_count ?? 0,
      following_count: user.following_count ?? 0,
      posts_count: user.posts_count ?? 0,
      created_at: user.created_at,
      email: user.email,
      is_private: user.is_private ?? false,
      is_following: user.is_following ?? false,
      // Nota: No enviamos password_hash al frontend por seguridad
    };

    res.json({
      msg: "Login exitoso",
      token,
      user: frontendUser,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error en el servidor", error: (error as Error).message });
  }
};

// Rutas
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;

/*
// src/routes/authRoutes.ts
import { Router, type RequestHandler } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { DataUser } from "../models/UsersModel";

const router = Router();

// Registro de nuevo usuario
const registerUser: RequestHandler = async (req, res) => {
  try {
    const { user_name, email, password } = req.body;

    if (!user_name || !email || !password) {
      res.status(400).json({ msg: "Todos los campos son requeridos" });
      return;
    }

    const existingUser = await DataUser.findOne({ email });
    if (existingUser) {
      res.status(400).json({ msg: "El usuario ya existe" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new DataUser({
      user_name,
      alias_user: user_name,
      email,
      password_hash: hashedPassword,
      created_at: new Date(),
      avatar_url: "defaultAvatar.jpg",
      bio: "",
      location: "",
      banner_url: "",
      followers_count: 0,
      following_count: 0,
      posts_count: 0,
      is_private: false,
      is_following: false,
      is_verified: false,
      reputation: 0,
    });

    await newUser.save();

    res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error en el servidor", error: (error as Error).message });
  }
};

// Login de usuario
const loginUser: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ msg: "Todos los campos son requeridos" });
      return;
    }

    const user = await DataUser.findOne({ email });
    if (!user) {
      res.status(400).json({ msg: "Usuario no encontrado" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      res.status(400).json({ msg: "Contraseña incorrecta" });
      return;
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no está definido en el .env");
    }

    const token = jwt.sign(
      {
        id: user._id,
        user_name: user.user_name,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const frontendUser = {
      id: user._id.toString(),
      user: user.user_name,
      username: user.alias_user || user.user_name,
      avatar_url: user.avatar_url || "defaultAvatar.jpg",
      is_verified: user.is_verified ?? false,
      bio: user.bio ?? "",
      location: user.location ?? "",
      banner_url: user.banner_url ?? "",
      followers_count: user.followers_count ?? 0,
      following_count: user.following_count ?? 0,
      posts_count: user.posts_count ?? 0,
      created_at: user.created_at,
      email: user.email,
      is_private: user.is_private ?? false,
      is_following: user.is_following ?? false,
    };

    res.json({
      msg: "Login exitoso",
      token,
      user: frontendUser,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error en el servidor", error: (error as Error).message });
  }
};

// Rutas
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
*/
