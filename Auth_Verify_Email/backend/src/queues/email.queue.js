import { Queue } from "bullmq";
import redis from "../config/redis.js";

class EmailQueue {
  constructor() {
    this.queue = new Queue("emailQueue", {
      connection: redis,
    });
  }

  async addVerificationEmail(data) {
    console.log("QUEUE JOB ADDED");
    console.log(data);

    await this.queue.add(
      "sendVerificationEmail",
      data,
      {
        attempts: 3,
        removeOnComplete: true,
      }
    );

    console.log("JOB PUSHED TO REDIS");
  }
}

export default new EmailQueue();