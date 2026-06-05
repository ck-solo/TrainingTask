import AuthService from "../services/AuthService.js";

class AuthController {
  async signup(req, res) {
    try {
      const result = await AuthService.signup(req.body);

      return res.status(201).json(result);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
  
  async verifyEmail(req, res) {
    try {
      const { token } = req.query;

      await AuthService.verifyEmail(token);

      return res.status(200).json({
        success: true,
        message: "Email verified successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new AuthController();
