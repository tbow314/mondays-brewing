const locations = [
  {
    name: 'Peters Township',
    address: '1055 Waterdam Plaza',
    city: 'Peters Township, PA',
    hours: [
      { days: 'Mon – Thu', time: '4PM – 9PM' },
      { days: 'Friday', time: '4PM – 10PM' },
      { days: 'Saturday', time: '2PM – 10PM' },
      { days: 'Sunday', time: '2PM – 8PM' },
    ],
    mapUrl: 'https://maps.google.com/?q=1055+Waterdam+Plaza+Peters+Township+PA',
  },
  {
    name: 'Greenfield',
    address: '563 Greenfield Avenue',
    city: 'Greenfield, Pittsburgh, PA',
    hours: [
      { days: 'Monday', time: '5PM – 10PM' },
      { days: 'Tuesday', time: 'CLOSED' },
      { days: 'Wed – Fri', time: '5PM – 10PM' },
      { days: 'Saturday', time: '12PM – 10PM' },
      { days: 'Sunday', time: '12PM – 8PM' },
    ],
    mapUrl: 'https://maps.google.com/?q=563+Greenfield+Avenue+Pittsburgh+PA',
  },
]

export function LocationsSection() {
  return (
    <section id="locations" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.4em] text-primary/80 mb-4">
          Find Us
        </p>
        <h2 className="font-headline text-5xl md:text-6xl italic font-light text-on-background">
          Our Taprooms
        </h2>
        <div className="w-16 h-px bg-primary/40 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {locations.map((loc) => (
          <div
            key={loc.name}
            className="p-8 md:p-10 bg-surface-container/40 border border-outline-variant/15 rounded-xl hover:border-primary/20 transition-all duration-300"
          >
            <h3 className="font-headline text-3xl italic text-primary mb-1">
              {loc.name}
            </h3>
            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-6">
              {loc.address} · {loc.city}
            </p>

            <div className="space-y-2 mb-8">
              {loc.hours.map((h) => (
                <div key={h.days} className="flex justify-between items-center py-2 border-b border-outline-variant/10 last:border-0">
                  <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                    {h.days}
                  </span>
                  <span className={`font-body text-sm ${h.time === 'CLOSED' ? 'text-error/70' : 'text-on-surface'}`}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={loc.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-primary hover:text-on-primary bg-primary/10 hover:bg-primary border border-primary/20 hover:border-primary px-5 py-2.5 rounded-lg transition-all duration-300"
            >
              Get Directions →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
