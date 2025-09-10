const { User } = require("../Models/UserModel");

module.exports.PasswordChangeController = async (req, res) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;

  try {
    const user = await User.findById(req.user.id).select('+password');

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "New Password & Confirm Password is not matching!!!" });
    }

    const isMatch = await user.matchPassword(oldPassword);

    if (!isMatch) {
      return res.status(400).json({ message: "Wrong Password!!!" });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({ message: "Password Updated Successfully" });
    
  } catch (error) {
    res.status(400).json({ message: `Error : ${error.message}` });
  }
  
};