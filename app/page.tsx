const polls = [
  {
    id: "1",
    question: "Which feature should we build first?",
    totalVotes: 42,
    status: "active",
  },
  {
    id: "2",
    question: "What is the best time for a team meeting?",
    totalVotes: 28,
    status: "active",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <section className="mx-auto max-w-5xl">
        <p className="text-emerald-400 font-semibold tracking-widest">
          POLL PULSE
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Create polls. Collect votes. See the pulse.
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          Poll Pulse is an AI-assisted polling app for students, teams, and
          communities to create quick polls and view results.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
            <p className="text-sm text-slate-400">Active Polls</p>
            <h2 className="mt-2 text-3xl font-bold">2</h2>
          </div>

          <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
            <p className="text-sm text-slate-400">Total Votes</p>
            <h2 className="mt-2 text-3xl font-bold">70</h2>
          </div>

          <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
            <p className="text-sm text-slate-400">Status</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-400">
              Running
            </h2>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Current Polls</h2>

          <div className="mt-4 grid gap-4">
            {polls.map((poll) => (
              <article
                key={poll.id}
                className="rounded-xl bg-slate-900 p-5 border border-slate-800"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{poll.question}</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {poll.totalVotes} votes collected
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
                    {poll.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}