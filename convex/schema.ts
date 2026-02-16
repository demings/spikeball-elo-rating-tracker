import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  players: defineTable({
    name: v.string(),
    elo: v.number(),
    wins: v.number(),
    losses: v.number(),
    createdBy: v.id("users"),
  }).index("by_elo", ["elo"])
    .index("by_creator", ["createdBy"]),

  matches: defineTable({
    team1Player1: v.id("players"),
    team1Player2: v.id("players"),
    team2Player1: v.id("players"),
    team2Player2: v.id("players"),
    team1Score: v.number(),
    team2Score: v.number(),
    winningTeam: v.union(v.literal(1), v.literal(2)),
    playerElos: v.optional(v.object({
      team1Player1Elo: v.number(),
      team1Player2Elo: v.number(),
      team2Player1Elo: v.number(),
      team2Player2Elo: v.number(),
    })),
    eloChanges: v.object({
      team1Player1Change: v.number(),
      team1Player2Change: v.number(),
      team2Player1Change: v.number(),
      team2Player2Change: v.number(),
    }),
    recordedBy: v.id("users"),
  }).index("by_recorder", ["recordedBy"])
    .index("by_player1", ["team1Player1"])
    .index("by_player2", ["team1Player2"])
    .index("by_player3", ["team2Player1"])
    .index("by_player4", ["team2Player2"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
