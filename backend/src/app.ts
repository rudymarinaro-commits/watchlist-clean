import express from "express";
import session from "express-session";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import watchlistRoutes from "./routes/watchlist.routes";
import userRoutes from "./routes/user.routes";

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());

app.use(
    session({
        secret: process.env.SESSION_SECRET || "dev-fallback-secret",
        resave: false,
        saveUninitialized: false,
    })
);

app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);
app.use("/user", userRoutes);

export default app;
