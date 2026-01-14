import express from "express";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

export function buildApp() {
    const app = express();

    app.use(express.json());

    app.get("/health", (_req, res) => {
        res.json({ ok: true });
    });

    app.use(notFound);
    app.use(errorHandler);

    return app;
}