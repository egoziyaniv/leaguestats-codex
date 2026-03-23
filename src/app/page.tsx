export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Soccer League Management</h1>
          <p className="text-xl text-slate-300">
            Comprehensive sports statistics and league management system
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-700 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">League Tables</h2>
            <p className="text-slate-300">
              View comprehensive league standings with win/loss records and statistics
            </p>
          </div>
          <div className="bg-slate-700 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-400">Player Stats</h2>
            <p className="text-slate-300">
              Track individual player performance including goals, assists, and cards
            </p>
          </div>
          <div className="bg-slate-700 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Game Events</h2>
            <p className="text-slate-300">
              Detailed game statistics with events timeline and match analysis
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-400">
            Admin panel available for authorized users
          </p>
        </div>
      </div>
    </main>
  );
}
