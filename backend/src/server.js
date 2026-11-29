import http from "http";
import dotenv from "dotenv";
import app from "./app.js";
import { initSocket } from "./sockets/index.js";
import prisma from "./config/prisma.js";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);
const server = http.createServer(app);

initSocket(server);

// Startup check: if the ChatMessage table (or its clientId column) is missing,
// chat messages can't be saved and disappear on refresh. Say so loudly.
prisma.chatMessage
  .findFirst({ select: { id: true, clientId: true } })
  .then(() => console.log("[db] ChatMessage table OK"))
  .catch((err) =>
    console.error(
      "[db] ChatMessage check failed, run `npx prisma db push`:",
      err.message
    )
  );

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});
