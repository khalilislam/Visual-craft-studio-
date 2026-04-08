export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 z-10 relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-2xl font-bebas text-white tracking-widest mb-2">
            VISUAL<span className="text-gold">CRAFT</span>
          </h2>
          <p className="text-neutral-500 text-sm">© 2026 VisualCraft Studio. All rights reserved.</p>
        </div>
        
        <div className="flex gap-12">
          <div className="flex flex-col gap-3">
            <span className="text-white text-xs font-bold uppercase tracking-widest mb-2">Platform</span>
            <a href="#" className="text-neutral-500 hover:text-gold text-sm transition-colors">Showcase</a>
            <a href="#" className="text-neutral-500 hover:text-gold text-sm transition-colors">Pricing</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-white text-xs font-bold uppercase tracking-widest mb-2">Support</span>
            <a href="#" className="text-neutral-500 hover:text-gold text-sm transition-colors">Help Center</a>
            <a href="#" className="text-neutral-500 hover:text-gold text-sm transition-colors">API Docs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
