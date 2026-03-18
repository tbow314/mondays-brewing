export function AboutSection() {
  return (
    <section id="story" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.4em] text-primary/80 mb-4">
              Who We Are
            </p>
            <h2 className="font-headline text-5xl md:text-6xl italic font-light text-on-background mb-8 leading-tight">
              Crafted for<br />
              <span className="text-primary">Community</span>
            </h2>

            <div className="space-y-5 font-body text-on-surface-variant leading-relaxed">
              <p>
                Mondays Brewing Company is your local neighborhood taproom microbrewery,
                serving both Peters Township and Greenfield in the Pittsburgh region.
              </p>
              <p>
                We are deeply committed and passionate about the beer we produce and the
                communities we support. From crisp lagers to bold sours, every pour reflects
                our dedication to craft.
              </p>
              <p>
                Beyond beer, we offer locally-crafted seltzer, cider, mead, wine, spirits,
                and soda — because a great taproom should have something for everyone.
              </p>
              <p className="font-headline italic text-on-surface text-lg">
                &ldquo;Each location is a community center where people come together.&rdquo;
              </p>
            </div>
          </div>

          {/* Stats/values side */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '2', label: 'Locations' },
              { number: '4+', label: 'Beer Styles' },
              { number: 'PGH', label: 'Pittsburgh Proud' },
              { number: '∞', label: 'Community First' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-8 bg-surface-container/40 border border-outline-variant/15 rounded-xl text-center"
              >
                <div className="font-headline text-4xl italic text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
