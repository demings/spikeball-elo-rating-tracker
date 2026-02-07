import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function Leaderboard() {
  const players = useQuery(api.players.list) || [];

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold">Leaderboard</h2>
        <p className="text-gray-600">Players ranked by ELO rating</p>
      </div>
      
      <div className="p-6">
        {players.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No players yet. Add some players to get started!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Rank</th>
                  <th className="text-left py-3 px-4 font-semibold">Player</th>
                  <th className="text-left py-3 px-4 font-semibold">ELO</th>
                  <th className="text-left py-3 px-4 font-semibold">Wins</th>
                  <th className="text-left py-3 px-4 font-semibold">Losses</th>
                  <th className="text-left py-3 px-4 font-semibold">Win Rate</th>
                </tr>
              </thead>
              <tbody>
                {players.map((player, index) => {
                  const totalGames = player.wins + player.losses;
                  const winRate = totalGames > 0 ? Math.round((player.wins / totalGames) * 100) : 0;
                  
                  return (
                    <tr key={player._id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                            index === 0 ? 'bg-yellow-100 text-yellow-800' :
                            index === 1 ? 'bg-gray-100 text-gray-800' :
                            index === 2 ? 'bg-orange-100 text-orange-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">{player.name}</td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-lg">{player.elo}</span>
                      </td>
                      <td className="py-3 px-4 text-green-600 font-medium">{player.wins}</td>
                      <td className="py-3 px-4 text-red-600 font-medium">{player.losses}</td>
                      <td className="py-3 px-4">
                        <span className={`font-medium ${
                          winRate >= 70 ? 'text-green-600' :
                          winRate >= 50 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {winRate}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
