import React, { useState } from "react";
import Contact from "../../main Pages/Contact";

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((s) => !s)}
        className="w-full text-left px-6 py-4 flex items-start justify-between gap-4"
      >
        <div>
          <h4 className="text-gray-800 font-semibold">{q}</h4>
          <p className="text-sm text-gray-500 mt-1">{open ? "Tap to collapse" : "Tap to expand"}</p>
        </div>
        <div className={`ml-4 transform transition-transform ${open ? "rotate-45" : "rotate-0"}`}>
          <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      <div className={`px-6 pb-6 transition-all ${open ? "block" : "hidden"}`}>
        <p className="text-gray-600 text-sm">{a}</p>
      </div>
    </div>
  );
};

const Stat = ({ value, label }) => (
  <div className="bg-white rounded-xl p-5 text-center shadow-sm">
    <div className="text-2xl font-extrabold text-blue-700">{value}</div>
    <div className="text-sm text-gray-500 mt-1">{label}</div>
  </div>
);

const ThirdParty = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* Intro / Summary */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
              Third-Party Motor Insurance
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 leading-tight">
              Simple. Compliant. Affordable.
            </h1>
            <p className="text-gray-600 max-w-xl">
              Third-party insurance protects you against legal liabilities for damages or injuries caused to
              others in an accident. Fast issuance, competitive premiums and clear claim support make it ideal for
              daily drivers and fleet owners alike.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#myform"
                className="inline-flex items-center gap-3 bg-blue-700 text-white px-5 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
              >
                Get Instant Quote
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <a
                href="/learn-more"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full font-medium bg-white border text-blue-700 hover:shadow"
              >
                Learn more
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 p-6 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-gray-500">Recommended for</div>
                  <div className="text-lg font-bold text-blue-800 mt-1">Private Cars, Two-wheelers & Taxis</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Stat value="₹3k+" label="Avg annual premium" />
                  <Stat value="24/7" label="Claim support" />
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-3">
                <li className="text-sm text-gray-600 flex items-start gap-3">
                  <span className="text-green-600 font-bold">•</span> Covers third-party bodily injury & property damage
                </li>
                <li className="text-sm text-gray-600 flex items-start gap-3">
                  <span className="text-green-600 font-bold">•</span> Legal defence & settlement costs included
                </li>
                <li className="text-sm text-gray-600 flex items-start gap-3">
                  <span className="text-green-600 font-bold">•</span> Optional add-ons like towing & breakdown assistance
                </li>
              </ul>
            </div>

            {/* Decorative badge */}
            <div className="absolute -top-4 -right-4">
              <div className="bg-white border border-green-100 text-green-700 rounded-xl px-3 py-2 shadow-md text-xs font-semibold">
                Reg. Compliant ✔
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Benefits</h3>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { t: "Legal Protection", d: "Covers legal liabilities and settlements." },
            { t: "Affordable", d: "Low cost plans for basic compliance." },
            { t: "Quick Issuance", d: "Policy issued within minutes online." },
            { t: "24/7 Support", d: "Help for claims & emergencies anytime." },
          ].map((b, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7l3-7z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className="font-semibold text-blue-800">{b.t}</h4>
              <p className="text-sm text-gray-600 mt-2">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage & Add-ons */}
      <section className="max-w-6xl mx-auto px-6 py-10 bg-gradient-to-b from-white to-gray-50 rounded-xl">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">What third-party covers</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <p>
                Third-party insurance protects you against liabilities arising from injuries or property damage caused to
                others. It does not cover damage to your own vehicle — for that, choose a comprehensive plan or add collision cover.
              </p>

              <ul className="list-disc list-inside space-y-2">
                <li>Bodily injury to third parties (medical & legal costs)</li>
                <li>Property damage to third-party vehicles/objects</li>
                <li>Legal defence & settlements as required by law</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Popular Add-ons</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Towing & Roadside Assistance",
                "Personal Accident Cover",
                "Legal Expenses Cover",
                "Loss of Accessories"
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <div className="w-9 h-9 rounded-md bg-green-50 flex items-center justify-center text-green-600">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M12 2v20M2 12h20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">{a}</div>
                    <div className="text-xs text-gray-500">Optional & budget friendly</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Quick compare */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Compare</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Basic", price: "₹2,999/yr", features: ["Third-party cover", "24/7 claims"] },
            { name: "Business", price: "₹4,999/yr", features: ["Third-party + legal", "Roadside assist"] },
            { name: "Fleet", price: "Custom", features: ["Bulk pricing", "Priority support"] },
          ].map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition flex flex-col">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold text-blue-800">{p.name}</div>
                <div className="text-sm text-gray-500">Popular</div>
              </div>

              <div className="mt-6">
                <div className="text-3xl font-extrabold text-green-700">{p.price}</div>
                <div className="text-xs text-gray-500 mt-1">Approx. annual</div>
              </div>

              <ul className="mt-6 space-y-2 text-sm text-gray-600 flex-1">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <a
                  href="/contact"
                  className="block w-full text-center bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800"
                >
                  Choose {p.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Claim Process */}
      <section className="max-w-6xl mx-auto px-6 py-12 bg-gradient-to-b from-white to-gray-50 rounded-xl">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Claim process — simple steps</h3>
        <div className="grid md:grid-cols-4 gap-6 text-sm text-gray-600">
          {[
            { s: "1", title: "Report", desc: "Report incident to our 24/7 hotline or app." },
            { s: "2", title: "Document", desc: "Upload FIR, photos & documents via portal." },
            { s: "3", title: "Survey", desc: "Surveyor assessment & estimate." },
            { s: "4", title: "Settlement", desc: "Fast settlement or legal support." },
          ].map((step, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {step.s}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{step.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{step.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Frequently asked questions</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <FAQItem
            q="Is third-party mandatory?"
            a="Yes — driving without at least a valid third-party insurance is illegal in many jurisdictions. It protects others in case of damage or injury."
          />
          <FAQItem
            q="Does third-party cover my own vehicle?"
            a="No. Third-party does not cover damages to your own vehicle. For that, choose a comprehensive policy or add collision cover."
          />
          <FAQItem
            q="How long does claim settlement take?"
            a="Minor claims can be settled within days; complex claims involving legal processes may take longer. We offer fast-track options for registered repairs."
          />
          <FAQItem
            q="Can I add roadside assistance later?"
            a="Yes — add-ons like towing and roadside support can usually be added at policy purchase or during renewal."
          />
        </div>
      </section>

      {/* Strong CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12 text-center">
        <div className="inline-block bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-4 rounded-full shadow-lg">
          <div className="font-bold text-lg">Need help choosing a plan?</div>
          <div className="text-sm mt-1">Call our agents or get an instant quote online.</div>
        </div>
      </section>
<div id="myform">
<Contact purpose="third party insurance"/>
</div>
    </div>
  );
};

export default ThirdParty;
