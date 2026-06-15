import { Schema, model, models } from "mongoose";

export const readingListBookSchema = new Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  author_name: { type: [String], default: [] },
  first_publish_year: { type: Number },
  cover_i: { type: Number },
});

export const readingListBook =
  models.readingListBook || model("readingListBook", readingListBookSchema);
