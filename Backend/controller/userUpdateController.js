import AuthUser from "../model/userModel.js";
import bcrypt from "bcryptjs";

// UPDATE EMAIL
const updateEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({ success: false, message: "Email required" });
    }

    await AuthUser.findByIdAndUpdate(req.userId, { email });

    res.json({ success: true, message: "Email updated successfully" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error updating email" });
  }
};

// UPDATE PASSWORD
const updatePassword = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password || password.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await AuthUser.findByIdAndUpdate(req.userId, {
      password: hashedPassword,
    });

    res.json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error updating password" });
  }
};

// UPDATE NAME
const updateName = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.json({ success: false, message: "Name required" });
    }

    await AuthUser.findByIdAndUpdate(req.userId, { name });

    res.json({ success: true, message: "Name updated successfully" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error updating name" });
  }
};

export { updateEmail, updatePassword, updateName };
