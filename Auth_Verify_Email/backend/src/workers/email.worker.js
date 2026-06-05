import { Worker } from "bullmq";
import IORedis from "ioredis";
import EmailService from "../services/EmailService.js";

const workerConnection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  maxRetriesPerRequest: null,
});

console.log("Email Worker Started");

const worker = new Worker(
  "emailQueue",
  async (job) => {
    try {
      console.log("WORKER RECEIVED JOB");

      const { email, token } = job.data;

      await EmailService.sendVerificationEmail(
        email,
        token
      );

      console.log(`Mail Sent To ${email}`);
    } catch (error) {
      console.log("EMAIL ERROR");
      console.log(error);
      throw error;
    }
  },
  {
    connection: workerConnection,
  }
);