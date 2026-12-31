const User = require("../model/User");
const bcrypt = require("bcrypt");

const { createSecretToken } = require("../utils/SecretToken");

module.exports.Signup = async (req, res, next) => {
  try {
    const { email, password, username, phone } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }
    const user = await User.create({ email, password, username, phone });
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: true,
      sameSite: "lax",
    });
    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, user });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ message: "All fields are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "Incorrect password or email" });
    }
    const auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.json({ message: "Incorrect password or email" });
    }
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
      sameSite: "lax",
    });
    res
      .status(201)
      .json({ message: "User logged in successfully", success: true });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.Logout = (req, res) => {
  // 1. Clear specific cookies (must match the options used when setting them)
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // true in HTTPS
    sameSite: 'strict', // or 'lax' / 'none' depending on your setup
    path: '/'
  });

  // 2. If you want to clear all cookies sent by the browser (requires cookie-parser)
  if (req.cookies) {
    Object.keys(req.cookies).forEach((cookieName) => {
      res.clearCookie(cookieName, { path: '/' });
    });
  }

  // 3. Send confirmation back to React
  res.status(200).json({ message: 'Cookies cleared successfully' });
}