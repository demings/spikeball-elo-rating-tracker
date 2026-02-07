import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { PlayerManagement } from "./components/PlayerManagement";
import { MatchRecorder } from "./components/MatchRecorder";
import { Leaderboard } from "./components/Leaderboard";
import { MatchHistory } from "./components/MatchHistory";
import { useState } from "react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm h-16 flex justify-between items-center border-b shadow-sm px-4">
        <h2 className="text-xl font-semibold text-primary">Spikeball ELO Tracker</h2>
        <SignOutButton />
      </header>
      <main className="flex-1 p-8">
        <Content />
      </main>
      <Toaster />
    </div>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const [activeTab, setActiveTab] = useState<"leaderboard" | "record" | "players" | "history">("leaderboard");

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Unauthenticated>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">Spikeball ELO Tracker</h1>
          <p className="text-xl text-secondary mb-8">Track your Spikeball matches and ELO ratings</p>
          <SignInForm />
        </div>
      </Unauthenticated>

      <Authenticated>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">Spikeball ELO Tracker</h1>
          <p className="text-xl text-secondary mb-6">
            Welcome back, {loggedInUser?.email ?? "friend"}!
          </p>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
            {[
              { id: "leaderboard", label: "Leaderboard" },
              { id: "record", label: "Record Match" },
              { id: "players", label: "Manage Players" },
              { id: "history", label: "Match History" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "leaderboard" && <Leaderboard />}
          {activeTab === "record" && <MatchRecorder />}
          {activeTab === "players" && <PlayerManagement />}
          {activeTab === "history" && <MatchHistory />}
        </div>
      </Authenticated>
    </div>
  );
}
