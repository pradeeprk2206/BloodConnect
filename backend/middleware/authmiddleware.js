const jwt = require("jsonwebtoken")
const { User, Donor } = require("../models/user")

const authmiddleware = async (req, res, next) => {
  try {
    const authheader = req.headers.authorization

    if (!authheader || !authheader.startsWith("Bearer ")) {
      return res.status(400).json({
        success: false,
        message: "Access denied, Token required"
      })
    }

    const token = authheader.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // look in both collections and set the role from where the account is found
    let account = await User.findById(decoded.id).select("_id")
    let role = "user"

    if (!account) {
      account = await Donor.findById(decoded.id).select("_id")
      role = "donor"
    }

    if (!account) {
      return res.status(400).json({
        success: false,
        message: "User account not found"
      })
    }

    req.user = { id: account._id, role }
    next()
  } catch (error) {
    if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid or Expired Token"
      })
    }
    console.error(error)
    return res.status(500).json({
      success: false,
      message: "Authentication failed"
    })
  }
}

module.exports = authmiddleware