import mailer from "../config/mailer.js";

class EmailService {
  async sendVerificationEmail(email, token) {
    const verificationLink =
      `${process.env.CLIENT_URL}/api/auth/verify-email?token=${token}`;

    await mailer.sendMail({
      to: email,
      subject: "Verify Your Email",
      html: `
        <h2>Email Verification</h2>

        <p>Click the button below to verify your account.</p>

        <a href="${verificationLink}">
          Verify Email
        </a>
      `,
    });
  }
}

export default new EmailService();