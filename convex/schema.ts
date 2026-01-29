
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  artworks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    images: v.optional(v.array(v.string())),
    artistId: v.string(), // Hardcoded for this task
    createdAt: v.number(),
  }).index("by_created_at", ["createdAt"]),
});