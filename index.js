import "dotenv/config";
import express from "express";
import cors from "cors";
import path from 'path';

import taskRoutes from "./modules/routes/task.routes.js";
import authRoutes from "./modules/routes/auth.routes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import connectDB from "./config/db.js";

const app = express();
app.use("/uploads", express.static(path.resolve("uploads/")));

app.use(cors({
    origin: [process.env.FRONTEND_URL, "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api", taskRoutes);
app.use("/api", authRoutes);

app.use(errorMiddleware);

const port = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();