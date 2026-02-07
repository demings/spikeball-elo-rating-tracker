import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function PlayerManagement() {
  const [newPlayerName, setNewPlayerName] = useState("");
  const players = useQuery(api.players.list) || [];
  const createPlayer = useMutation(api.players.create);

  const handleCreatePlayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerName.trim()) return;

    try {
      await createPlayer({ name: newPlayerName.trim() });
      setNewPlayerName("");
      toast.success("Player created successfully!");
    } catch (error) {
      toast.error("Failed to create player");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold mb-4">Add New Player</h2>
        <form onSubmit={handleCreatePlayer} className="flex gap-4">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            placeholder="Player name"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!newPlayerName.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add Player
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">All Players</h2>
        </div>
        <div className="p-6">
          {players.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No players yet. Add your first player above!</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {players.map((player) => (
                <div key={player._id} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-lg">{player.name}</h3>
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <p>ELO: <span className="font-medium">{player.elo}</span></p>
                    <p>Wins: <span className="font-medium">{player.wins}</span></p>
                    <p>Losses: <span className="font-medium">{player.losses}</span></p>
                    <p>Win Rate: <span className="font-medium">
                      {player.wins + player.losses > 0 
                        ? Math.round((player.wins / (player.wins + player.losses)) * 100)
                        : 0}%
                    </span></p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
