const { User } = require("../Models/UserModel");

module.exports.Register = async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json({ message: "New user created", user: newUser });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Username already exist!!!" })
    }
    res.status(400).json({ message: `Error in Registration ${error.message}` });
  }
};

module.exports.showUsers = async (req, res) => {
  try {
    const users = await User.find({ isAdmin: false }).sort({username:1});
    res.status(200).json(users);
  } catch (error) {
    res.status(400).json({ message: `Error in fetching ${error.message}` });
  }
};

module.exports.showUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: `Error in fetching ${error.message}` });
  }
};

module.exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ message: "User Updated", user });
  } catch (error) {
    res.status(400).json({ message: `Error in Updating ${error.message}` });
  }
};

module.exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted User", user });
  } catch (error) {
    res.status(400).json({ message: `Error in deleting ${error.message}` });
  }
};