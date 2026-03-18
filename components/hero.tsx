export function Hero({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="w-full h-full bg-cover bg-center opacity-35"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      {/* Glow accents */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="font-label text-[11px] uppercase tracking-[0.4em] text-primary/80 mb-6">
          Pittsburgh&apos;s Neighborhood Craft Brewery
        </p>

        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-light italic text-on-background leading-[0.9] mb-6">
          Mondays<br />
          <span className="text-primary">Brewing</span>
        </h1>

        <p className="font-label text-xs uppercase tracking-[0.3em] text-on-surface-variant mb-4">
          The Dark Sommelier
        </p>

        <p className="font-body text-on-surface-variant text-lg max-w-xl mx-auto leading-relaxed mb-12">
          Your local neighborhood taproom microbrewery, serving both Peters Township
          and Greenfield in the Pittsburgh region.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#locations"
            className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Find a Taproom
          </a>
          <button
            onClick={onOpenAssistant}
            className="bg-surface-container-high/60 border border-outline-variant/30 text-on-surface px-8 py-3 rounded-lg font-label text-sm tracking-widest uppercase hover:border-primary/50 transition-all"
          >
            Ask the Assistant
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-on-surface-variant/40">
        <span className="font-label text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/40 to-transparent" />
      </div>
    </section>
  )
}
