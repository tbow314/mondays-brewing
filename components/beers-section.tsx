const beverages = [
  {
    category: 'Lagers',
    description: 'Crisp, clean, and refreshingly crafted with precision and care.',
    icon: '🍺',
  },
  {
    category: 'Ales',
    description: 'Complex and satisfying ales brewed for every palate.',
    icon: '🍻',
  },
  {
    category: 'Sours',
    description: 'Bold, tart, and adventurous. Our sours push the boundaries.',
    icon: '⚗️',
  },
  {
    category: "IPA's",
    description: 'Hop-forward and aromatic — brewed for the discerning hophead.',
    icon: '🌿',
  },
  {
    category: 'Cider & Mead',
    description: 'Locally crafted cider and mead, celebrating regional ingredients.',
    icon: '🍯',
  },
  {
    category: 'Spirits & Wine',
    description: 'Curated selections including local seltzer, wine, and spirits.',
    icon: '🥃',
  },
]

export function BeersSection() {
  return (
    <section id="beers" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.4em] text-primary/80 mb-4">
          On Tap
        </p>
        <h2 className="font-headline text-5xl md:text-6xl italic font-light text-on-background">
          The Brews
        </h2>
        <div className="w-16 h-px bg-primary/40 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {beverages.map((bev) => (
          <div
            key={bev.category}
            className="group p-6 bg-surface-container/60 border border-outline-variant/15 rounded-xl hover:border-primary/30 hover:bg-surface-container-high/60 transition-all duration-300"
          >
            <div className="text-3xl mb-4">{bev.icon}</div>
            <h3 className="font-headline text-2xl italic text-primary mb-2">
              {bev.category}
            </h3>
            <p className="font-body text-on-surface-variant text-sm leading-relaxed">
              {bev.description}
            </p>
          </div>
        ))}
      </div>

      <p className="text-center mt-10 font-label text-xs uppercase tracking-widest text-on-surface-variant/50">
        Rotating taps — ask your server what&apos;s fresh
      </p>
    </section>
  )
}
