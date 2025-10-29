const {User} = require("../models/auth");

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, birthDate } = req.body;
    const user = new User({ name, email, password, birthDate });
    await user.save();
    res.status(201).json({ message: "user created" })
  } catch (error) {
    res.status(400).json(error);
  }
}

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (user) {
      res.status(200).json({ message: 'Login successful' });
    } else {
      res.status(401).json({ message: 'Invalid email or password' })
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

exports.logoutUser = async (req, res ) => {
  try {
    // Here you can handle session invalidation if using sessions
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Get current user
exports.getMe = async (req, res) => {
  res.json(req.user);
};

















// exports.loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email, password });
//     if (user) {
//       res.status(200).json({ message: "Login successful" });
//     } else {
//       res.status(401).json({ message: "Invalid email or password" });
//     }
// } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// }