import { Router } from "express";
import {
  haldleUrlShortener,
  handleShortUrlVisit,
  handleUrlAnalytics,
} from "../controllers/url.controllers.js";

const router = Router();
router.post("/", haldleUrlShortener);
router.get("/:shortId", handleShortUrlVisit);
router.get("/analytics/:id", handleUrlAnalytics);

export { router };
