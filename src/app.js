import express from "express";
const app = express();
import { router } from "./routes/url.js";

app.use(express.urlencoded());
app.use(express.json());

// app.use("/", router);
app.use("/url", router);
app.use("/", router);

export { app };
