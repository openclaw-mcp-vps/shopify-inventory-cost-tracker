export default function Page() {
  const features = [
    "Landed cost tracking per SKU",
    "Storage & fulfillment fee sync",
    "Real-time Shopify webhook sync",
    "Profit margin alerts",
    "Multi-variant COGS breakdown",
    "CSV export & reporting"
  ];

  const faqs = [
    {
      q: "How does it connect to my Shopify store?",
      a: "After subscribing, you install our Shopify app with one click. We use OAuth and webhooks to sync your product and order data in real time — no manual imports needed."
    },
    {
      q: "What costs can I track beyond the product price?",
      a: "You can log landed costs (shipping, duties, tariffs), storage fees, fulfillment fees, and any custom overhead per SKU or variant. The dashboard calculates your true COGS automatically."
    },
    {
      q: "What happens if I have more than 100 SKUs?",
      a: "The $19/mo plan supports unlimited SKUs. We built this specifically for stores with large catalogs — bulk import, variant grouping, and batch cost updates are all included."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          Shopify Inventory Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track True Inventory Costs<br />
          <span className="text-[#58a6ff]">Across Every Shopify Variant</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop guessing your margins. Monitor landed costs, storage fees, and fulfillment expenses per SKU — with real-time profit alerts synced directly from Shopify.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Tracking — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No setup fees. Cancel anytime. Works with any Shopify plan.</p>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
          {features.map((f) => (
            <div key={f} className="flex items-start gap-2 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
              <span className="text-[#58a6ff] mt-0.5 text-sm">&#10003;</span>
              <span className="text-sm text-[#c9d1d9]">{f}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <p className="text-[#6e7681] text-sm mb-6">per month, billed monthly</p>
          <ul className="text-left space-y-2 mb-8">
            {["Unlimited SKUs & variants", "Shopify webhook sync", "Landed cost & fee tracking", "Margin alerts via email", "CSV export", "Priority support"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">&#10003;</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl px-6 py-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} Shopify Inventory Cost Tracker. All rights reserved.
      </footer>
    </main>
  );
}
