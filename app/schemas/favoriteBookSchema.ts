import { Schema, model, models } from "mongoose";

export const favoriteBookSchema = new Schema({
  key: { type: String, required: true },
  title: { type: String, required: true },
  author_name: { type: [String], required: true },
  first_publish_year: { type: Number, required: true },
  cover_i: { type: Number, required: true },
});

export const FavoriteBook =
  models.FavoriteBook || model("FavoriteBook", favoriteBookSchema);
