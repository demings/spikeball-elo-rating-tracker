import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }
    
    return await ctx.db
      .query("players")
      .withIndex("by_elo")
      .order("desc")
      .collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to create a player");
    }

    return await ctx.db.insert("players", {
      name: args.name,
      elo: 1200, // Starting ELO
      wins: 0,
      losses: 0,
      createdBy: userId,
    });
  },
});

export const getById = query({
  args: {
    playerId: v.id("players"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.playerId);
  },
});

export const updateElo = mutation({
  args: {
    playerId: v.id("players"),
    newElo: v.number(),
    won: v.boolean(),
  },
  handler: async (ctx, args) => {
    const player = await ctx.db.get(args.playerId);
    if (!player) {
      throw new Error("Player not found");
    }

    await ctx.db.patch(args.playerId, {
      elo: args.newElo,
      wins: args.won ? player.wins + 1 : player.wins,
      losses: args.won ? player.losses : player.losses + 1,
    });
  },
});
