import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import weatherRoutes from "./routes/weather.routes.js";

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {

        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        console.log("Blocked CORS origin:", origin);
        return callback(new Error("Not allowed by CORS"));
    }
}));
app.use(express.json());

// Health check
app.use("/api/health", healthRoutes);

// Weather API
app.use("/api/weather", weatherRoutes);

export default app;