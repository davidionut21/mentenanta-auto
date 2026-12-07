import express from "express";
import cors from "cors";
import operatiuniRouter from "./routes/operatiuni.js";
import categoriiRouter from "./routes/categorii.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

const CORS_ORIGIN =
    process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(
    cors({
        origin: CORS_ORIGIN
    })
);

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

app.use("/auth", authRouter);
app.use("/operatiuni", requireAuth, operatiuniRouter);
app.use("/categorii", categoriiRouter);

app.use((req, res) => {
    res.status(404).json({
        error: "Ruta nu există."
    });
});

app.use((err, req, res, next) => {
    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            error: "Categoria nu există."
        });
    }

    const status =
        Number.isInteger(err.status) &&
        err.status >= 400 &&
        err.status < 600
            ? err.status
            : 500;

    if (status === 500) {
        console.error(err);
    }

    res.status(status).json({
        error:
            status === 500
                ? "Eroare internă a serverului."
                : err.message
    });
});

export default app;
