import mongoose from "mongoose";
import TodoRoutes from "./todos/routes";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  TodoRoutes(app);
  // Reports only the status, never the connection string.
  app.get("/lab6/status", (req, res) => {
    const readyState = mongoose.connection.readyState;
    res.json({
      mongo: readyState === 1,
      readyState,
      status: STATES[readyState] ?? "unknown",
      database: mongoose.connection.name,
      note: process.env.DATABASE_CONNECTION_STRING
        ? "DATABASE_CONNECTION_STRING is set"
        : "DATABASE_CONNECTION_STRING not set",
    });
  });
}
