import express, { Express } from "express";
import ticketRoutes from "./api/v1/routes/ticketRoutes";

// Initialize Express application
const app: Express = express();

// Define a route
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
});

app.use(express.json());

app.use("/api/v1", ticketRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;