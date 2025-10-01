"use client";

import { useState } from "react";

type Candidate = {
  id: string;
  name: string;
  votes: number;
};

export default function Page() {
  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: "c1", name: "Alice", votes: 0 },
    { id: "c2", name: "Bob", votes: 0 },
    { id: "c3", name: "Charlie", votes: 0 },
  ]);

  const [voters, setVoters] = useState<string[]>([]); // Track voter IDs
  const [voterId, setVoterId] = useState(""); // Current voter input
  const [message, setMessage] = useState("");

  const castVote = (candidateId: string) => {
    if (!voterId.trim()) {
      setMessage("Enter your Voter ID!");
      return;
    }
    if (voters.includes(voterId)) {
      setMessage("You have already voted!");
      return;
    }

    setCandidates((prev) =>
      prev.map((c) =>
        c.id === candidateId ? { ...c, votes: c.votes + 1 } : c
      )
    );
    setVoters((prev) => [...prev, voterId]);
    setMessage("Vote cast successfully!");
    setVoterId("");
  };

  const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Blockchain-based Voting System (Demo)
      </h1>

      {/* Voter Input */}
      <div className="bg-white p-6 rounded-xl shadow mb-6 space-y-4">
        <input
          type="text"
          placeholder="Enter Voter ID"
          value={voterId}
          onChange={(e) => setVoterId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <p className="text-sm text-gray-500">
          Each Voter ID can vote only once.
        </p>
      </div>

      {/* Candidates */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Candidates</h2>
        <ul className="space-y-3">
          {candidates.map((c) => (
            <li
              key={c.id}
              className="p-4 border rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="font-medium text-lg">{c.name}</h3>
                <p className="text-gray-600 text-sm">
                  Votes: {c.votes} (
                  {totalVotes > 0
                    ? ((c.votes / totalVotes) * 100).toFixed(1)
                    : 0}
                  %)
                </p>
              </div>
              <button
                onClick={() => castVote(c.id)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Vote
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Message */}
      {message && (
        <div className="text-center mb-6 text-green-600 font-semibold">
          {message}
        </div>
      )}

      {/* Voter List */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-2">Voters (Demo IDs)</h2>
        {voters.length === 0 && (
          <p className="text-gray-500 text-sm">No votes yet.</p>
        )}
        <ul className="text-gray-700 text-sm space-y-1">
          {voters.map((v, idx) => (
            <li key={idx}>{v}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
