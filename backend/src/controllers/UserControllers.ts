import UserSchema from "../models/UserSchema.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import NotificationsSchema from "../models/NotificationsSchema.ts";
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";

export const getUsers = async (req, res) => {
  const users = await UserSchema.find()
    .populate("followers")
    .populate("following");
  res.json(users);
};

export const getUsersById = async (req, res) => {
  const { userId } = req.params;

  const user = await UserSchema.findById(userId)
    .populate("followers")
    .populate("following");
  res.json(user);
};

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  try {
    const newUser = await UserSchema.create({
      username,
      user_alias: username,
      email,
      password: hashed,
    });

    res.json(newUser);
  } catch (err) {
    console.log(err);
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const foundedUser = await UserSchema.findOne({ email });
    if (!foundedUser) return res.status(404).json({ mesage: "User not found" });

    const isPasswordValid = await bcrypt.compare(
      password,
      foundedUser?.password
    );
    if (!isPasswordValid)
      return res.status(401).json({ mesage: "Invalid password" });

    const token = jwt.sign({ id: foundedUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ user: foundedUser, token });
  } catch (err) {
    console.log(err);
  }
};

export const getProfile = (req, res) => {
  try {
    // req.user ya viene del middleware authLogin
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    res.json({ user: req.user }); // Devuelve el usuario decodificado del token
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const followUser = async (req, res) => {
  const { userId } = req.params;
  const { myUserId } = req.body;

  try {
    const userToFollow = await UserSchema.findById(userId);
    if (!userToFollow)
      return res.status(404).json({ message: "User not found" });

    const myUser = await UserSchema.findById(myUserId);
    if (!myUser)
      return res.status(404).json({ message: "Your user is not found" });

    const isFollowing = userToFollow.followers.includes(myUserId);

    if (isFollowing) {
      userToFollow.followers = userToFollow.followers.filter(
        (u) => u.toString() !== myUserId.toString()
      );

      myUser.following = myUser.following.filter(
        (u) => u.toString() !== userId
      );
    } else {
      userToFollow.followers.push(myUserId);
      myUser.following.push(userId);

      const addNotification = await NotificationsSchema.create({
        toUser: userId,
        sender: myUser,
        message: `${myUser.username} has follow you.`,
        type: "follow",
      });

      userToFollow.notifications.push(addNotification._id);
      userToFollow.save();
    }

    userToFollow.followers_count = userToFollow.followers.length;
    myUser.following_count = myUser.following.length;

    await myUser.save();
    await userToFollow.save();
    res.json(userToFollow);
  } catch (err) {
    console.log(err);
  }
};

export const updateProfile = async (req, res) => {
  const { userId } = req.params;
  const { user_alias, bio, location, links } = req.body;

  const foundedUser = await UserSchema.findByIdAndUpdate(
    userId,
    {
      user_alias: user_alias,
      bio: bio,
      location: location,
      links: links,
    },
    { new: true }
  );
  if (!foundedUser) return res.status(404).json({ message: "User not found" });

  res.json(foundedUser);
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadAvatar = async (req, res) => {
  try {
    const file = req.file;
    const { userId } = req.params;

    if (!file) {
      return res.status(400).json({ error: "No se subió ningún archivo" });
    }

    // Ruta absoluta para la carpeta uploads
    const uploadsDir = path.join(__dirname, "../uploads");

    // Asegurarse de que la carpeta existe
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Nuevo nombre con extensión
    const newFileName = `avatar-${Date.now()}${path.extname(
      file.originalname
    )}`;
    const newPath = path.join(uploadsDir, newFileName);

    // Renombrar el archivo
    fs.renameSync(file.path, newPath);

    // URL para acceder a la imagen
    const imageUrl = `/uploads/${newFileName}`;

    await UserSchema.findByIdAndUpdate(
      userId,
      {
        avatar_url: imageUrl,
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Avatar subido exitosamente",
      imageUrl: imageUrl,
      filename: newFileName,
    });
  } catch (error) {
    console.error("Error al subir avatar:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
