import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";

// ELO calculation function
function calculateEloChange(
  playerElo: number,
  opponentElo: number,
  won: boolean,
  kFactor = 32
): number {
  const expectedScore = 1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));
  const actualScore = won ? 1 : 0;
  return Math.round(kFactor * (actualScore - expectedScore));
}

function getScoreMultiplier(team1Score: number, team2Score: number): number {
  const scoreDiff = Math.abs(team1Score - team2Score);
  const totalPoints = Math.max(1, team1Score + team2Score);
  const multiplier = 1 + scoreDiff / totalPoints;
  return Math.min(2, Math.max(1, multiplier));
}

export const recordMatch = mutation({
  args: {
    team1Player1: v.id("players"),
    team1Player2: v.id("players"),
    team2Player1: v.id("players"),
    team2Player2: v.id("players"),
    team1Score: v.number(),
    team2Score: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to record a match");
    }

    // Get all players
    const [p1, p2, p3, p4] = await Promise.all([
      ctx.db.get(args.team1Player1),
      ctx.db.get(args.team1Player2),
      ctx.db.get(args.team2Player1),
      ctx.db.get(args.team2Player2),
    ]);

    if (!p1 || !p2 || !p3 || !p4) {
      throw new Error("One or more players not found");
    }

    const winningTeam = args.team1Score > args.team2Score ? 1 : 2;
    const team1Won = winningTeam === 1;

    // Calculate average ELO for each team
    const team1AvgElo = (p1.elo + p2.elo) / 2;
    const team2AvgElo = (p3.elo + p4.elo) / 2;

    const scoreMultiplier = getScoreMultiplier(args.team1Score, args.team2Score);
    const adjustedKFactor = 32 * scoreMultiplier;

    // Calculate ELO changes
    const team1Player1Change = calculateEloChange(p1.elo, team2AvgElo, team1Won, adjustedKFactor);
    const team1Player2Change = calculateEloChange(p2.elo, team2AvgElo, team1Won, adjustedKFactor);
    const team2Player1Change = calculateEloChange(p3.elo, team1AvgElo, !team1Won, adjustedKFactor);
    const team2Player2Change = calculateEloChange(p4.elo, team1AvgElo, !team1Won, adjustedKFactor);

    // Update player ELOs
    await Promise.all([
      ctx.runMutation(api.players.updateElo, {
        playerId: args.team1Player1,
        newElo: p1.elo + team1Player1Change,
        won: team1Won,
      }),
      ctx.runMutation(api.players.updateElo, {
        playerId: args.team1Player2,
        newElo: p2.elo + team1Player2Change,
        won: team1Won,
      }),
      ctx.runMutation(api.players.updateElo, {
        playerId: args.team2Player1,
        newElo: p3.elo + team2Player1Change,
        won: !team1Won,
      }),
      ctx.runMutation(api.players.updateElo, {
        playerId: args.team2Player2,
        newElo: p4.elo + team2Player2Change,
        won: !team1Won,
      }),
    ]);

    // Record the match
    return await ctx.db.insert("matches", {
      team1Player1: args.team1Player1,
      team1Player2: args.team1Player2,
      team2Player1: args.team2Player1,
      team2Player2: args.team2Player2,
      team1Score: args.team1Score,
      team2Score: args.team2Score,
      winningTeam,
      playerElos: {
        team1Player1Elo: p1.elo,
        team1Player2Elo: p2.elo,
        team2Player1Elo: p3.elo,
        team2Player2Elo: p4.elo,
      },
      eloChanges: {
        team1Player1Change,
        team1Player2Change,
        team2Player1Change,
        team2Player2Change,
      },
      recordedBy: userId,
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const matches = await ctx.db
      .query("matches")
      .order("desc")
      .take(20);

    // Get player names for each match
    const matchesWithPlayers = await Promise.all(
      matches.map(async (match) => {
        const [p1, p2, p3, p4] = await Promise.all([
          ctx.db.get(match.team1Player1),
          ctx.db.get(match.team1Player2),
          ctx.db.get(match.team2Player1),
          ctx.db.get(match.team2Player2),
        ]);

        return {
          ...match,
          team1Player1Name: p1?.name || "Unknown",
          team1Player2Name: p2?.name || "Unknown",
          team2Player1Name: p3?.name || "Unknown",
          team2Player2Name: p4?.name || "Unknown",
        };
      })
    );

    return matchesWithPlayers;
  },
});
