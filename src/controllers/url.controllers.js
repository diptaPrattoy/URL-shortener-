import shortid from "shortid";
import { urlModel } from "../models/url.models.js";

const DATA = async function allData() {
  const data = await urlModel.find({});
  return data;
};

async function haldleUrlShortener(req, res) {
  let originalUrl = req.body.url;

  if (!originalUrl) return res.status(400).json({ message: "url is required" });

  const Shortid = shortid.generate();

  const insertedData = await urlModel.create({
    shortId: Shortid,
    originalId: originalUrl,
    visitHistory: [],
  });
  const data = await urlModel.find({});

  // res.status(201).json(insertedData);
  // res.render("index", { id: insertedData.shortId, data: data, count: 0 });
  res.redirect("/");
}

async function handleShortUrlVisit(req, res) {
  const shortIdfromUrl = req.params.shortId;

  const foundedUrl = await urlModel.findOneAndUpdate(
    { shortId: shortIdfromUrl },
    {
      $push: {
        visitHistory: {
          timeOfVisit: Date.now(),
        },
      },
    }
  );

  await res.redirect(foundedUrl.originalId);
}

async function handleUrlAnalytics(req, res) {
  const ID = req.params.id;
  console.log(ID);
  if (!ID) return res.send("Id is required to see analyticss");
  const url = await urlModel.findOne({ shortId: ID });

  res.status(200).json({
    totalClicks: `${url.visitHistory.length}`,
  });
}

async function handleHomePage(req, res) {
  const data = await urlModel.find({});
  res.render("index", {
    data: data,
    count: 0,
    id: data[data.length - 1].shortId,
  });
}

export {
  haldleUrlShortener,
  handleShortUrlVisit,
  handleUrlAnalytics,
  handleHomePage,
};
