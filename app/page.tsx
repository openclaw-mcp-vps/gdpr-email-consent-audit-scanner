export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Scan Email Lists for{" "}
          <span className="text-[#58a6ff]">GDPR Consent Gaps</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload your CSV or Excel subscriber list and instantly identify contacts missing valid GDPR consent records. Get a detailed audit report with actionable fixes before regulators do.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Auditing — $15/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">No credit card required for trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "📋", title: "CSV & Excel Upload", desc: "Drag-and-drop your subscriber exports from any ESP." },
          { icon: "🔍", title: "Consent Matching", desc: "Cross-reference emails against consent timestamps automatically." },
          { icon: "📊", title: "Audit Reports", desc: "Downloadable PDF reports with per-subscriber compliance status." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1 text-sm">{f.title}</h3>
            <p className="text-[#8b949e] text-xs">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Unlimited email list uploads",
              "Consent gap detection & scoring",
              "Downloadable PDF audit reports",
              "Actionable remediation checklist",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What file formats are supported?",
              a: "We support CSV and Excel (.xlsx, .xls) files exported from any major email service provider including Mailchimp, Klaviyo, and HubSpot."
            },
            {
              q: "Is my subscriber data stored?",
              a: "No. Uploaded files are processed in-memory and immediately discarded after the audit report is generated. We never store your subscriber data."
            },
            {
              q: "What counts as a valid GDPR consent record?",
              a: "A valid record includes a consent timestamp, the source of consent (e.g. signup form), and the specific processing purpose. Our scanner checks for all three fields."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2 text-sm">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} GDPR Email Consent Audit Scanner. Built for EU email marketers.
      </footer>
    </main>
  );
}
