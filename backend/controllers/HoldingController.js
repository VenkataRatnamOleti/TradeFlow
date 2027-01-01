const Holding = require("../model/HoldingsModel");

module.exports.index = async (req, res, next) => {
  try {
    const holdings = await Holding.findById(req.body.id);
    res
      .status(201)
      .json({ message: "Holdings fetched Successfully!", success: true, holdings });
    next();
  } catch (error) {
    console.error(error);
  }
};
 
// module.exports.Login = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res.json({ message: "All fields are required" });
//     }
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.json({ message: "Incorrect password or email" });
//     }
//     const auth = await bcrypt.compare(password, user.password);
//     if (!auth) {
//       return res.json({ message: "Incorrect password or email" });
//     }
//     const token = createSecretToken(user._id);
//     res.cookie("token", token, {
//       withCredentials: true,
//       httpOnly: false,
//       sameSite: "lax",
//     });
//     res
//       .status(201)
//       .json({ message: "User logged in successfully", success: true });
//     next();
//   } catch (error) {
//     console.error(error);
//   }
// };

// module.exports.Logout = (req, res) => {
  
//   res.clearCookie('token', {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === 'production', // true in HTTPS
//     sameSite: 'strict', // or 'lax' / 'none' depending on your setup
//     path: '/'
//   });


//   if (req.cookies) {
//     Object.keys(req.cookies).forEach((cookieName) => {
//       res.clearCookie(cookieName, { path: '/' });
//     });
//   }

//   res.status(200).json({ message: 'Cookies cleared successfully' });
// }