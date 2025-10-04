import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    originalId: {
      type: String,
      required: true,
      unique: true,
    },
    visitHistory: [
      {
        timeOfVisit: {
          type: Number, 
        },
      },
    ],
  },
  { timestamps: true }
);

const urlModel = mongoose.model("url", urlSchema);

export { urlModel };
