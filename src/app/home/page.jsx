import Link from "next/link";

export default async function Play() {
  const res = await fetch("https://www.freetogame.com/api/games");
  const games = await res.json();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Hero Header */}
      <header className="relative pt-24 pb-16 md:py-28 overflow-hidden bg-gradient-to-b from-blue-900/20 to-transparent">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent leading-[1.1]">
            Ultimate Free Games
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed px-4">
            Discover the best free-to-play games across all platforms. Updated daily with the latest releases and top-rated titles.
          </p>
        </div>
      </header>

      {/* Main Grid */}
      <main className="container mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <span className="w-2 h-8 bg-blue-600 rounded-full mr-3" />
            All Games
            <span className="ml-3 px-2 py-0.5 bg-blue-600/20 text-blue-500 text-xs rounded-md">
              {games.length} Titles
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {games.map((game) => (
            <Link 
              href={`/home/${game.id}`} 
              key={game.id}
              className="group relative bg-[#151515] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={game.thumbnail} 
                  alt={game.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 px-2 py-1 bg-blue-400/10 rounded">
                    {game.genre}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    {game.platform.includes("PC") ? "PC" : "Web"}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">
                  {game.title}
                </h3>
                
                <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed mb-4">
                  {game.short_description}
                </p>

                <div className="flex items-center text-xs font-bold text-gray-300 group-hover:text-blue-400 transition-colors">
                  VIEW DETAILS
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>

              {/* Decorative gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </main>

      {/* Footer Space */}
      <footer className="py-20 border-t border-white/5 mt-20 text-center">
        <p className="text-gray-600 text-sm italic">
          Powered by FreeToGame API
        </p>
      </footer>
    </div>
  );
}