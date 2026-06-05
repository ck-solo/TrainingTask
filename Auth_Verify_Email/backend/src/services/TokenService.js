import jwt from "jsonwebtoken";

class TokenService {
  generateVerificationToken(payload) {
    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );
  }

  verifyToken(token) {
    return jwt.verify(
      token,
      process.env.JWT_SECRET
    );
  }
}

export default new TokenService();