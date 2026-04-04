import jwt from "jsonwebtoken";

const authAdmin = async (req, res, next) => {
  const { adminToken } = req.cookies;

  if (!adminToken) {
    return res.status(401).json({ success: false, message: "Not Authorized - No Token" });
  }

  try {
    const tokenDecode = jwt.verify(adminToken, process.env.JWT_SECRET);

    if (tokenDecode.email === process.env.ADMIN_EMAIL) {
      return next();
    } else {
      return res.status(403).json({ success: false, message: "Not Authorized - Invalid Admin" });
    }

  } catch (error) {
    console.error("JWT Verify Error:", error);
    res.status(401).json({ success: false, message: "Invalid or Expired Token" });
  }
};

export default authAdmin;
