import express from "express";
const app = express();
import { router } from "./routes/url.js";
import ejs from "ejs";
// Set EJS as the view engine
app.set("view engine", "ejs");

app.use(express.urlencoded());
app.use(express.json());
app.use(express.static("../public"));
app.use(express.static("../public"));

// app.use("/", router);
app.use("/url", router);
app.use("/", router);
app.use("/home", router);

export { app };
