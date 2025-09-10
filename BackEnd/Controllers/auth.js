const { User } = require("../Models/UserModel");
const generateToken = require("../utils/token");

module.exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username }).select("+password");

    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user);

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
        maxAge: 2 * 24 * 60 * 60 * 1000,
      })

      res.status(200).json({
        message: "Login Successful",
        user: {
          id: user._id,
          name: user.name,
          isAdmin: user.isAdmin
        }
      });
    } else {
      res.status(400).json({ message: "Invalid Username or Password" });
    }
  } catch (error) {
    res.status(500).json({ message: `Server Error : ${error.message}` });
  }
};

module.exports.logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false,
    sameSite: "Lax"
  });

  res.status(200).json({message: "Logged out successfully"});
};