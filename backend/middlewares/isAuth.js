import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "token not found" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
//console.log("DECODED:", decoded); // 👈 DEBUG
    req.user = { _id: decoded.userId }; // 👈 VERY IMPORTANT

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default isAuth;
