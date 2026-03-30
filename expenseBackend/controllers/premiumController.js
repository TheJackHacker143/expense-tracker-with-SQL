const Users = require("../models/UsersTable");

// 🔹 Update user premium status
const updatePremiumStatus = async (req, res) => {
  try {

    // ✅ Security check – ensure authenticated user exists
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized access" });
    }

    // 🔹 Fetch user from DB using primary key (id from JWT middleware)
    const user = await Users.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Idempotent check – avoid unnecessary DB update
    if (user.isPremiumUser) {
      return res.status(200).json({ message: "User already premium", isPremiumUser: true });
    }

    // 🔹 Update premium flag
    user.isPremiumUser = true;

    // 🔹 Save updated user to database
    await user.save();

    // ✅ Return only required info (avoid exposing password/email etc.)
    res.status(200).json({ 
      message: "Premium activated",
      isPremiumUser: true 
    });

  } catch (error) {
    console.error("Error updating premium status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// 🔹 Get premium status
const getPremiumStatus = async (req, res) => {
  try {

    // ✅ Security check – ensure authenticated user exists
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized access" });
    }

    // 🔹 Fetch user from DB
    const user = await Users.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Return only premium status (secure response)
    res.status(200).json({ 
      isPremiumUser: user.isPremiumUser 
    });

  } catch (error) {
    console.error("Error getting premium status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { updatePremiumStatus, getPremiumStatus };