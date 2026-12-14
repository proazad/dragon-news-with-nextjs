import Navbar from "@/components/shared/Navbar";

const categories = ["All News", "Bangladesh", "World", "Politics", "Business", "Sports", "Technology", "Entertainment"];

const latest = [
  { category: "Bangladesh", title: "Demo headline: City life gets a fresh start with new public services", excerpt: "Sample story card for the Dragon News landing page. Replace with real reporting when the newsroom feed is connected.", time: "12 min ago", gradient: "from-red-700 via-rose-600 to-orange-500" },
  { category: "Technology", title: "Demo headline: Young developers are building the next wave of local apps", excerpt: "A placeholder technology story showing how featured reporting will look on the home page.", time: "38 min ago", gradient: "from-slate-900 via-blue-800 to-cyan-500" },
  { category: "Sports", title: "Demo headline: A last-over thriller keeps fans on the edge of their seats", excerpt: "Sample sports coverage card with space for match reports, scores and analysis.", time: "1 hour ago", gradient: "from-emerald-800 via-green-600 to-lime-500" },
  { category: "Business", title: "Demo headline: Small shops find new customers through online orders", excerpt: "Placeholder business news for markets, startups and everyday money stories.", time: "2 hours ago", gradient: "from-amber-700 via-yellow-600 to-orange-400" },
  { category: "World", title: "Demo headline: Global leaders meet to discuss climate and trade", excerpt: "Sample international story card, ready to be replaced by live wire updates.", time: "3 hours ago", gradient: "from-indigo-900 via-purple-700 to-fuchsia-500" },
  { category: "Entertainment", title: "Demo headline: New films and music set the weekend mood", excerpt: "A demo entertainment card for cinema, music and culture coverage.", time: "4 hours ago", gradient: "from-pink-700 via-rose-500 to-red-400" },
];

const trending = [
  "Demo: Morning headlines everyone is reading",
  "Demo: Weather update for the week ahead",
  "Demo: Five stories to know before noon",
  "Demo: The match, the market and the movie",
  "Demo: Voices from the street on city traffic",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-slate-900">
      <Navbar />

      {/* Breaking ticker */}
      <div className="bg-red-700 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-sm sm:px-6">
          <span className="shrink-0 rounded bg-white px-2 py-0.5 font-bold uppercase tracking-wide text-red-700">Breaking</span>
          <p className="truncate">Demo ticker: Dragon News landing page is live — replace these sample headlines with real news.</p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Masthead */}
        <div className="border-b-4 border-double border-slate-900 pb-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-700">Truth • Speed • Trust</p>
          <h1 className="mt-1 font-serif text-5xl font-black tracking-tight sm:text-6xl">Dragon News</h1>
          <p className="mt-2 text-sm text-slate-600">Your daily window to Bangladesh and the world.</p>
        </div>

        {/* Categories */}
        <nav aria-label="News categories" className="flex flex-wrap justify-center gap-2 py-5">
          {categories.map((c, i) => (
            <a key={c} href="#latest" className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${i === 0 ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-red-700 hover:text-white"}`}>{c}</a>
          ))}
        </nav>

        {/* Hero + trending */}
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-lg lg:col-span-2">
            <div className="flex h-64 items-end bg-gradient-to-br from-red-800 via-rose-700 to-orange-500 p-6 sm:h-80">
              <span className="rounded bg-white/90 px-2 py-1 text-xs font-bold uppercase tracking-wide text-red-700">Top Story · Demo</span>
            </div>
            <div className="p-6">
              <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">Demo headline: A new morning for Dragon News readers</h2>
              <p className="mt-3 max-w-2xl text-slate-300">This is a sample lead story for the new landing page. Connect the newsroom feed and this space will carry the day&apos;s biggest report with photo, summary and live updates.</p>
              <p className="mt-4 text-xs uppercase tracking-widest text-slate-400">Dragon News Desk · Just now</p>
            </div>
          </article>

          <aside className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="border-b-2 border-red-700 pb-2 font-serif text-xl font-bold">Trending Now</h2>
            <ol className="mt-4 space-y-4">
              {trending.map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-serif text-2xl font-black leading-none text-red-700">{i + 1}</span>
                  <a href="#latest" className="text-sm font-medium leading-snug hover:text-red-700">{t}</a>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-xl bg-stone-100 p-4 text-sm text-slate-600">
              <p className="font-bold text-slate-900">Live updates</p>
              <p className="mt-1">Follow developing stories minute by minute, right here on Dragon News.</p>
            </div>
          </aside>
        </div>

        {/* Latest */}
        <div id="latest" className="mt-12 flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold">Latest News</h2>
          <span className="text-sm font-semibold text-red-700">Sample stories</span>
        </div>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((n) => (
            <article key={n.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
              <div className={`flex h-40 items-start bg-gradient-to-br ${n.gradient} p-4`}>
                <span className="rounded bg-white/90 px-2 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">{n.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg font-bold leading-snug group-hover:text-red-700">{n.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{n.excerpt}</p>
                <p className="mt-4 text-xs uppercase tracking-widest text-slate-400">{n.time} · Dragon News</p>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <section className="mt-12 rounded-2xl bg-slate-900 px-6 py-10 text-center text-white">
          <h2 className="font-serif text-3xl font-bold">The Dragon Briefing</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">The five stories that matter, in your inbox every morning. No noise, just news.</p>
          <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <input type="email" required placeholder="Your email address" className="w-full rounded-full px-5 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-red-500" />
            <button type="submit" className="shrink-0 rounded-full bg-red-700 px-6 py-3 font-bold transition hover:bg-red-600">Subscribe</button>
          </form>
        </section>
      </section>

      <footer id="about" className="bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl font-black text-white">Dragon News</p>
            <p className="mt-2 text-sm">Independent, reader-first journalism from Bangladesh to the world.</p>
          </div>
          <div>
            <p className="font-bold text-white">Sections</p>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.slice(1, 6).map((c) => (<li key={c}><a href="#latest" className="hover:text-white">{c}</a></li>))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-white">About</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white">About us</a></li>
              <li><a href="#about" className="hover:text-white">Contact</a></li>
              <li><a href="#latest" className="hover:text-white">All news</a></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} Dragon News. Demo headlines shown until the live feed is connected.</p>
      </footer>
    </main>
  );
}
