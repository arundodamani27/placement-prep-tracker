export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <header className="border-b border-slate-800 sticky top-0 bg-slate-950/90 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">PlacementPrep</h1>

          <nav className="hidden md:flex gap-8 text-slate-300">
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="#how" className="hover:text-white transition">
              How it Works
            </a>
            <a href="#cta" className="hover:text-white transition">
              Get Started
            </a>
          </nav>

          <a
            href="/dashboard"
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium"
          >
            Launch App
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-indigo-400 font-semibold mb-4 uppercase tracking-wider">
            Placement Preparation Platform
          </p>

          <h2 className="text-6xl font-bold leading-tight">
            Your Complete Placement Preparation Dashboard
          </h2>

          <p className="text-slate-400 text-xl mt-8 leading-relaxed max-w-2xl">
            Stop switching between GitHub, LeetCode, notes, to-do apps, and
            random trackers. Track your coding progress, study consistency, and
            placement readiness in one centralized platform.
          </p>

          <div className="flex gap-4 mt-10 flex-wrap">
            <a
              href="/dashboard"
              className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition"
            >
              Start Tracking
            </a>

            <a
              href="#features"
              className="px-8 py-4 rounded-2xl border border-slate-700 hover:bg-slate-800 transition"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Product Preview */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">GitHub Progress</p>
              <p className="text-4xl font-bold text-indigo-400 mt-4">143</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">LeetCode Solved</p>
              <p className="text-4xl font-bold text-amber-400 mt-4">126</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">Study Completion</p>
              <p className="text-4xl font-bold text-emerald-400 mt-4">68%</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">Readiness Score</p>
              <p className="text-4xl font-bold text-pink-400 mt-4">78%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold">
            Placement Preparation is Scattered Everywhere
          </h3>

          <p className="text-slate-400 text-lg mt-6 leading-relaxed">
            Students use GitHub for projects, LeetCode for coding practice,
            notebooks for study tracking, and separate apps for daily planning.
            This fragmentation kills consistency and makes progress invisible.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-20">
        <h3 className="text-4xl font-bold text-center mb-16">
          Everything in One Platform
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "GitHub Tracker",
              desc: "Monitor repositories, contribution streaks, followers, and coding consistency.",
            },
            {
              title: "LeetCode Tracker",
              desc: "Track solved problems, contest ratings, topic mastery, and DSA progress.",
            },
            {
              title: "Study Tracker",
              desc: "Manage DSA, DBMS, OS, CN, SQL, aptitude, and interview preparation.",
            },
            {
              title: "Daily Goals",
              desc: "Set daily coding and study tasks to stay consistent and accountable.",
            },
            {
              title: "Placement Readiness Score",
              desc: "Get a real-time score showing how prepared you are for placements.",
            },
            {
              title: "Unified Dashboard",
              desc: "One dashboard to monitor your entire preparation journey in one place.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-indigo-500 transition"
            >
              <h4 className="text-2xl font-semibold mb-4">{feature.title}</h4>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="max-w-7xl mx-auto px-8 py-20">
        <h3 className="text-4xl font-bold text-center mb-16">
          How It Works
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Connect your coding profiles and setup your preparation plan.",
            "Track your daily progress across coding, study, and practice.",
            "Measure readiness and improve consistently until placements.",
          ].map((step, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold mb-6">
                {index + 1}
              </div>

              <p className="text-slate-300 leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="max-w-5xl mx-auto px-8 py-24">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-16 text-center shadow-2xl">
          <h3 className="text-5xl font-bold">
            Build Consistency. Crack Placements.
          </h3>

          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            Stop guessing your progress. Start tracking your preparation with a
            system built for aspiring software engineers.
          </p>

          <a
            href="/dashboard"
            className="inline-block mt-10 px-10 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-lg transition"
          >
            Launch Dashboard
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 text-center text-slate-500">
        © 2026 PlacementPrep. Built for students preparing for software careers.
      </footer>
    </main>
  );
}