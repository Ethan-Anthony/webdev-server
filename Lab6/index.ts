import mongoose from "mongoose";
import TodoRoutes from "./todos/routes";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  TodoRoutes(app);
  // Reports only the status, never the connection string.
  app.get("/lab6/connection", (req, res) => {
    const readyState = mongoose.connection.readyState;
    res.json({
      readyState,
      status: STATES[readyState] ?? "unknown",
      database: mongoose.connection.name,
    });
  });
}
