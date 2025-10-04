import { Router } from "express";
import {
  haldleUrlShortener,
  handleShortUrlVisit,
  handleUrlAnalytics,
  handleHomePage,
} from "../controllers/url.controllers.js";

const router = Router();
router.post("/", haldleUrlShortener);
router.get("/", handleHomePage);
router.get("/data", handleHomePage);
router.post("/data", handleHomePage);
router.get("/visit/:shortId", handleShortUrlVisit);
router.get("/analytics/:id", handleUrlAnalytics);
export { router };
