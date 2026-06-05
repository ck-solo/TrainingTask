import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import emailQueue from "../queues/email.queue.js";
import UserRepository from "../repositories/implementations/UserRepository.js";
import TokenService from "./TokenService.js";
import redis from "../config/redis.js";

class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async signup({ name, email, password }) {
    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationId = uuidv4();

    const verificationToken = TokenService.generateVerificationToken({
      verificationId,
    });

    const userData = {
      name,
      email,
      password: hashedPassword,
    };

    await redis.set(
      `verify:${verificationId}`,
      JSON.stringify(userData),
      "EX",
      900,
    );

    await emailQueue.addVerificationEmail({
      email,
      token: verificationToken,
    });

    return {
      message: "Verification email will be sent",
      verificationToken,
    };
  }

  async verifyEmail(token) {
    const decoded = TokenService.verifyToken(token);

    const { verificationId } = decoded;

    const userData = await redis.get(`verify:${verificationId}`);

    if (!userData) {
      throw new Error("Verification link expired");
    }

    const parsedUser = JSON.parse(userData);

    const existingUser = await this.userRepository.findByEmail(
      parsedUser.email,
    );

    if (existingUser) {
      throw new Error("User already exists");
    }

    const user = await this.userRepository.createUser(parsedUser);

    await redis.del(`verify:${verificationId}`);

    return user;
  }
}

export default new AuthService();
