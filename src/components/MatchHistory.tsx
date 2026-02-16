import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function MatchHistory() {
  const matches = useQuery(api.matches.list) || [];

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold">Recent Matches</h2>
        <p className="text-gray-600">Last 20 matches played</p>
      </div>

      <div className="p-6">
        {matches.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No matches recorded yet. Record your first match!
          </p>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => (
              <div key={match._id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-gray-500">
                    {new Date(match._creationTime).toLocaleDateString()} at{" "}
                    {new Date(match._creationTime).toLocaleTimeString()}
                  </div>
                  <div
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      match.winningTeam === 1
                        ? "bg-blue-100 text-blue-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    Team {match.winningTeam} Won
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 items-center">
                  {/* Team 1 */}
                  <div
                    className={`text-center p-3 rounded ${
                      match.winningTeam === 1
                        ? "bg-blue-50 border-blue-200"
                        : "bg-gray-50"
                    } border`}
                  >
                    <div className="font-semibold text-blue-600 mb-2">
                      Team 1
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span>
                          {match.team1Player1Name}
                          {match.playerElos?.team1Player1Elo !== undefined ? (
                            <span className="text-xs text-gray-500">
                              {" "}
                              (ELO: {match.playerElos.team1Player1Elo})
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`text-sm ${
                            match.eloChanges.team1Player1Change > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {match.eloChanges.team1Player1Change > 0 ? "+" : ""}
                          {match.eloChanges.team1Player1Change}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>
                          {match.team1Player2Name}
                          {match.playerElos?.team1Player2Elo !== undefined ? (
                            <span className="text-xs text-gray-500">
                              {" "}
                              (ELO: {match.playerElos.team1Player2Elo})
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`text-sm ${
                            match.eloChanges.team1Player2Change > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {match.eloChanges.team1Player2Change > 0 ? "+" : ""}
                          {match.eloChanges.team1Player2Change}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {match.team1Score} - {match.team2Score}
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div
                    className={`text-center p-3 rounded ${
                      match.winningTeam === 2
                        ? "bg-red-50 border-red-200"
                        : "bg-gray-50"
                    } border`}
                  >
                    <div className="font-semibold text-red-600 mb-2">
                      Team 2
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span>
                          {match.team2Player1Name}
                          {match.playerElos?.team2Player1Elo !== undefined ? (
                            <span className="text-xs text-gray-500">
                              {" "}
                              (ELO: {match.playerElos.team2Player1Elo})
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`text-sm ${
                            match.eloChanges.team2Player1Change > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {match.eloChanges.team2Player1Change > 0 ? "+" : ""}
                          {match.eloChanges.team2Player1Change}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>
                          {match.team2Player2Name}
                          {match.playerElos?.team2Player2Elo !== undefined ? (
                            <span className="text-xs text-gray-500">
                              {" "}
                              (ELO: {match.playerElos.team2Player2Elo})
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`text-sm ${
                            match.eloChanges.team2Player2Change > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {match.eloChanges.team2Player2Change > 0 ? "+" : ""}
                          {match.eloChanges.team2Player2Change}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
