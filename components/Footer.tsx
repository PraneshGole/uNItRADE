const LINKS = {
  About: ["How It Works", "Our Story", "Partner Colleges", "Terms of Use"],
  Contact: ["Report an Issue", "Suggest a Feature", "For Colleges", "Email Us"],
  "Safety Tips": ["Safe Meetup Guide", "Avoid Scams", "Campus Safe Zones", "Emergency Contacts"],
};

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
                </svg>
              </div>
              <span className="font-bold text-lg tracking-tight">UniTrade</span>
            </div>
            <p className="text-green-300 text-sm leading-relaxed">
              The trusted second-hand marketplace for college students across India.
              Buy and sell safely within your campus community.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-green-500 mb-3">{title}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-green-200 hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-green-500">
          <span>© 2025 UniTrade · Safe Campus Marketplace for Students</span>
          <span className="text-green-400">Available across <strong className="text-green-300">200+ colleges</strong> in India</span>
        </div>
      </div>
    </footer>
  );
}
