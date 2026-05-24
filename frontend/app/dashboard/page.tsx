export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-4">
        Welcome to Placement Dashboard
      </h1>

      <p className="text-slate-400 text-lg mb-10">
        Track your placement preparation from one place.
      </p>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">GitHub Progress</p>
          <p className="text-3xl font-bold text-indigo-400 mt-3">Connected</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">LeetCode</p>
          <p className="text-3xl font-bold text-amber-400 mt-3">Coming Soon</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">Study Tracker</p>
          <p className="text-3xl font-bold text-emerald-400 mt-3">
            Coming Soon
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">Daily Goals</p>
          <p className="text-3xl font-bold text-pink-400 mt-3">Coming Soon</p>
        </div>
      </div>
    </div>
  );
}