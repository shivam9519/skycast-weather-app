import express from "express";

import { getWeather } from "../controllers/weather.controller.js";

import { weatherLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.get("/", weatherLimiter, getWeather);

export default router;