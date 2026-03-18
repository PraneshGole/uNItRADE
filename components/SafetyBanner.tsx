interface SafetyBannerProps {
  collegeName?: string;
}

export default function SafetyBanner({ collegeName }: SafetyBannerProps) {
  return (
    <section className="max-w-6xl mx-auto px-6">
      <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-2xl p-8 flex items-start gap-6 flex-wrap">
        <span className="text-5xl flex-shrink-0">🛡️</span>
        <div>
          <h3 className="text-white text-xl font-bold mb-2">Always Meet on Campus</h3>
          <p className="text-green-200 text-sm leading-relaxed max-w-xl">
            UniTrade is designed for safe, in-person exchanges within your college campus.
            {collegeName ? ` All listings here are from ${collegeName} students.` : ""}{" "}
            Never pay in advance. Always meet in public campus areas like the library,
            canteen, or department blocks. Your safety is our top priority.
          </p>
        </div>
      </div>
    </section>
  );
}
