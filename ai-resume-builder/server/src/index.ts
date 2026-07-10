import "./config/env";
import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";

const start = async () => {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`[SERVER] Running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
};

start().catch((err) => {
  console.error("[SERVER] Failed to start:", err);
  process.exit(1);
});
