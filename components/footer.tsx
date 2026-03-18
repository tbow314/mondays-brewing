export function Footer() {
  return (
    <footer id="contact" className="border-t border-outline-variant/15 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-headline text-2xl uppercase tracking-tighter text-primary mb-3">
              Mondays Brewing
            </div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-4">
              The Dark Sommelier
            </p>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Your neighborhood craft taproom in the Pittsburgh region.
              Two locations. One community.
            </p>
          </div>

          {/* Locations */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-4">Locations</p>
            <div className="space-y-3 font-body text-sm text-on-surface-variant">
              <div>
                <div className="text-on-surface">Peters Township</div>
                <div>1055 Waterdam Plaza</div>
              </div>
              <div>
                <div className="text-on-surface">Greenfield</div>
                <div>563 Greenfield Avenue, Pittsburgh</div>
              </div>
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-4">Connect</p>
            <div className="space-y-2 font-body text-sm text-on-surface-variant">
              <a href="mailto:info@mondays.beer" className="block hover:text-primary transition-colors">
                info@mondays.beer
              </a>
              <a
                href="https://facebook.com/mondaysbrewing"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-primary transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/mondaysbrewing"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-primary transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-label text-[9px] uppercase tracking-[0.3em] text-on-surface-variant/40">
            © {new Date().getFullYear()} Mondays Brewing Co. All rights reserved.
          </p>
          <p className="font-label text-[9px] uppercase tracking-[0.3em] text-on-surface-variant/30">
            Crafted for the discerning palate · Pittsburgh, PA
          </p>
        </div>
      </div>
    </footer>
  )
}
