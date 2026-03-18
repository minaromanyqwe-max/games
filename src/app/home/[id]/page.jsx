import Link from "next/link";

export default async function GameDetails({ params }) {
  const { id } = await params;

  const res = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
  const game = await res.json();

  if (!game || game.status === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
          <Link href="/" className="text-blue-500 hover:underline text-lg">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Hero Section */}
      <div className="relative min-h-[600px] md:h-[70vh] w-full overflow-hidden flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-20 transition-transform duration-700 md:opacity-30"
          style={{ backgroundImage: `url(${game.thumbnail})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-24 pb-12">
          {/* Back Button moved inside container for better alignment */}
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group mb-8"
          >
            <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            <span className="text-sm font-bold uppercase tracking-widest">Back to Games</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-10">
            <div className="w-full max-w-[280px] sm:max-w-[320px] mx-auto md:mx-0 shrink-0 transform hover:scale-105 transition-transform duration-500 shadow-2xl rounded-2xl overflow-hidden ring-1 ring-white/10">
              <img src={game.thumbnail} alt={game.title} className="w-full h-auto object-cover" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                <span className="px-3 py-1 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  {game.genre}
                </span>
                <span className="px-3 py-1 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  {game.platform}
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 tracking-tighter bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent leading-tight">
                {game.title}
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto md:mx-0 leading-relaxed mb-8">
                {game.short_description}
              </p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a 
                  href={game.game_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] active:scale-95 tracking-widest uppercase text-sm"
                >
                  Play Game ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Description & Screenshots */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold mb-8 flex items-center">
                <span className="w-10 h-1 bg-blue-500 mr-4 rounded-full" />
                About the Game
              </h2>
              <div 
                className="text-gray-400 leading-relaxed text-base sm:text-lg space-y-6 prose prose-invert max-w-none" 
                dangerouslySetInnerHTML={{ __html: game.description.replace(/\n/g, '<br/>') }} 
              />
            </section>

            {game.screenshots && game.screenshots.length > 0 && (
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold mb-8 flex items-center">
                  <span className="w-10 h-1 bg-purple-500 mr-4 rounded-full" />
                  Galleria
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {game.screenshots.map((s, i) => (
                    <div key={i} className="group overflow-hidden rounded-2xl bg-[#151515] border border-white/5 aspect-video relative">
                      <img 
                        src={s.image} 
                        alt={`Screenshot ${i + 1}`} 
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Key Info & Requirements */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#111] border border-white/5 rounded-3xl p-6 sm:p-8 backdrop-blur-xl lg:sticky lg:top-24">
              <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-8 border-b border-white/5 pb-4">Statistics</h3>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-y-8 gap-x-4">
                <InfoItem label="Released" value={game.release_date} />
                <InfoItem label="Publisher" value={game.publisher} />
                <InfoItem label="Developer" value={game.developer} />
                <InfoItem label="Status" value={game.status} />
              </div>

              {game.minimum_system_requirements && (
                <div className="mt-12 pt-8 border-t border-white/5 space-y-6">
                  <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em]">Hardware Requirements</h3>
                  <div className="space-y-4">
                    <RequirementItem label="OS" value={game.minimum_system_requirements.os} />
                    <RequirementItem label="CPU" value={game.minimum_system_requirements.processor} />
                    <RequirementItem label="RAM" value={game.minimum_system_requirements.memory} />
                    <RequirementItem label="GPU" value={game.minimum_system_requirements.graphics} />
                    <RequirementItem label="Disk" value={game.minimum_system_requirements.storage} />
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      <div className="h-20" />
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-gray-500 text-xs uppercase font-bold tracking-tight mb-1">{label}</p>
      <p className="text-white font-medium">{value || 'N/A'}</p>
    </div>
  );
}

function RequirementItem({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-gray-500 font-bold text-[10px] uppercase">{label}</span>
      <span className="text-gray-300">{value || 'TBD'}</span>
    </div>
  );
}