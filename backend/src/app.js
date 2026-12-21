import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import weatherRoutes from "./routes/weather.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.use("/api/health", healthRoutes);

// Weather API
app.use("/api/weather", weatherRoutes);

export default app;