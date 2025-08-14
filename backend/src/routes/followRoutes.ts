import { Router, type RequestHandler, Response } from "express";
import mongoose from "mongoose";
import { DataUser } from "../models/UsersModel";
import { authenticateToken, AuthRequest } from "../middlewares/authMiddleware";

const router = Router();

const followHandler = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const currentUserId = req.user!.id;
    const { userId } = req.params;
    const { follow } = req.body;

    if (currentUserId === userId) {
      res.status(400).json({ msg: "No puedes seguirte a ti mismo" });
      return;
    }

    const currentUserObjId = new mongoose.Types.ObjectId(currentUserId);
    const targetUserObjId = new mongoose.Types.ObjectId(userId);

    const currentUserDoc = await DataUser.findById(currentUserObjId);
    const targetUserDoc = await DataUser.findById(targetUserObjId);

    if (!currentUserDoc || !targetUserDoc) {
      res.status(404).json({ msg: "Usuario no encontrado" });
      return;
    }

    if (follow) {
      if (!currentUserDoc.following.includes(targetUserObjId)) {
        currentUserDoc.following.push(targetUserObjId);
        targetUserDoc.followers.push(currentUserObjId);
      }
    } else {
      currentUserDoc.following = currentUserDoc.following.filter(
        (id) => !id.equals(targetUserObjId)
      );
      targetUserDoc.followers = targetUserDoc.followers.filter(
        (id) => !id.equals(currentUserObjId)
      );
    }

    currentUserDoc.following_count = currentUserDoc.following.length;
    targetUserDoc.followers_count = targetUserDoc.followers.length;

    await currentUserDoc.save();
    await targetUserDoc.save();

    res.json({
      currentUser: {
        id: currentUserDoc._id,
        following_count: currentUserDoc.following_count,
      },
      targetUser: {
        id: targetUserDoc._id,
        followers_count: targetUserDoc.followers_count,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error interno del servidor" });
  }
};

// Aquí TypeScript ya acepta la función
router.patch("/:userId/follow", authenticateToken, followHandler);

export default router;
