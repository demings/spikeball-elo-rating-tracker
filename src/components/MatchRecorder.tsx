import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

export function MatchRecorder() {
  const [team1Player1, setTeam1Player1] = useState<Id<"players"> | "">("");
  const [team1Player2, setTeam1Player2] = useState<Id<"players"> | "">("");
  const [team2Player1, setTeam2Player1] = useState<Id<"players"> | "">("");
  const [team2Player2, setTeam2Player2] = useState<Id<"players"> | "">("");
  const [team1Score, setTeam1Score] = useState("");
  const [team2Score, setTeam2Score] = useState("");

  const players = useQuery(api.players.list) || [];
  const recordMatch = useMutation(api.matches.recordMatch);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!team1Player1 || !team1Player2 || !team2Player1 || !team2Player2) {
      toast.error("Please select all players");
      return;
    }

    if (!team1Score || !team2Score) {
      toast.error("Please enter scores for both teams");
      return;
    }

    const score1 = parseInt(team1Score);
    const score2 = parseInt(team2Score);

    if (score1 === score2) {
      toast.error("Scores cannot be tied");
      return;
    }

    // Check for duplicate players
    const selectedPlayers = [team1Player1, team1Player2, team2Player1, team2Player2];
    const uniquePlayers = new Set(selectedPlayers);
    if (uniquePlayers.size !== 4) {
      toast.error("Each player can only be selected once");
      return;
    }

    try {
      await recordMatch({
        team1Player1,
        team1Player2,
        team2Player1,
        team2Player2,
        team1Score: score1,
        team2Score: score2,
      });

      // Reset form
      setTeam1Player1("");
      setTeam1Player2("");
      setTeam2Player1("");
      setTeam2Player2("");
      setTeam1Score("");
      setTeam2Score("");

      toast.success("Match recorded successfully!");
    } catch (error) {
      toast.error("Failed to record match");
    }
  };

  if (players.length < 4) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Record Match</h2>
        <p className="text-gray-500">You need at least 4 players to record a match.</p>
        <p className="text-gray-500">Go to "Manage Players" to add more players.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h2 className="text-2xl font-bold mb-6">Record Match</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Team 1 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-600">Team 1</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Player 1
              </label>
              <select
                value={team1Player1}
                onChange={(e) => setTeam1Player1(e.target.value as Id<"players">)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select player</option>
                {players.map((player) => (
                  <option key={player._id} value={player._id}>
                    {player.name} (ELO: {player.elo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Player 2
              </label>
              <select
                value={team1Player2}
                onChange={(e) => setTeam1Player2(e.target.value as Id<"players">)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select player</option>
                {players.map((player) => (
                  <option key={player._id} value={player._id}>
                    {player.name} (ELO: {player.elo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Team 1 Score
              </label>
              <input
                type="number"
                value={team1Score}
                onChange={(e) => setTeam1Score(e.target.value)}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Team 2 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-red-600">Team 2</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Player 1
              </label>
              <select
                value={team2Player1}
                onChange={(e) => setTeam2Player1(e.target.value as Id<"players">)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select player</option>
                {players.map((player) => (
                  <option key={player._id} value={player._id}>
                    {player.name} (ELO: {player.elo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Player 2
              </label>
              <select
                value={team2Player2}
                onChange={(e) => setTeam2Player2(e.target.value as Id<"players">)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select player</option>
                {players.map((player) => (
                  <option key={player._id} value={player._id}>
                    {player.name} (ELO: {player.elo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Team 2 Score
              </label>
              <input
                type="number"
                value={team2Score}
                onChange={(e) => setTeam2Score(e.target.value)}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
          >
            Record Match
          </button>
        </div>
      </form>
    </div>
  );
}
