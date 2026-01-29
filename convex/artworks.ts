

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";


export const createArtwork = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    images: v.optional(v.array(v.string())),
    artistId: v.string(),
  },
  handler: async (ctx, args) => {
    
    if (!args.title || args.title.trim().length === 0) {
      throw new Error("Title is required");
    }

    if (args.price !== undefined && args.price < 0) {
      throw new Error("Price must be a positive number");
    }

    if (args.images && args.images.length > 3) {
      throw new Error("Maximum 3 images allowed");
    }

    
    const artworkId = await ctx.db.insert("artworks", {
      title: args.title.trim(),
      description: args.description?.trim(),
      price: args.price,
      images: args.images,
      artistId: args.artistId,
      createdAt: Date.now(),
    });

    return artworkId;
  },
});


export const listArtworks = query({
  args: {},
  handler: async (ctx) => {
    const artworks = await ctx.db
      .query("artworks")
      .order("desc")
      .collect();
    
    return artworks;
  },
});


export const getArtworkById = query({
  args: {
    id: v.id("artworks"),
  },
  handler: async (ctx, args) => {
    const artwork = await ctx.db.get(args.id);
    return artwork;
  },
});