import NotificationsSchema from "../models/NotificationsSchema.ts";
import UserSchema from "../models/UserSchema.ts";

export const getNotifications = async (req, res) => {
  const { userId } = req.params;

  const foundedUser = await UserSchema.findById(userId).populate({
    path: "notifications",
    populate: [
      { path: "toUser", select: "username user_alias avatar_url" },
      { path: "sender", select: "username user_alias avatar_url" },
      { path: "post" },
    ],
  });

  res.json(foundedUser?.notifications);
};

export const deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const { userId } = req.body;

    const foundedUser = await UserSchema.findById(userId).populate(
      "notifications"
    );
    await NotificationsSchema.findByIdAndDelete(notificationId);

    if (!foundedUser)
      return res.status(404).json({ message: "User not founded" });

    foundedUser.notifications = foundedUser?.notifications.filter(
      (noti) => noti._id.toString() !== notificationId.toString()
    );

    foundedUser.save();
  } catch (err) {
    console.log(err);
  }
};
