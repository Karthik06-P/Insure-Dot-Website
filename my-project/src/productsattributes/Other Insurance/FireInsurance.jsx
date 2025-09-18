import React from "react";
import {
  FaFireExtinguisher,
  FaShieldAlt,
  FaBuilding,
  FaHome,
  FaFileInvoiceDollar,
  FaHandsHelping,
} from "react-icons/fa";
import Contact from "../../main Pages/Contact";

const FireInsuranceNew = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center px-10 py-20 max-w-7xl mx-auto">
        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 leading-tight">
            Fire Insurance <br /> Built for Your Safety
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Protect your home, office, or industrial property with our
            comprehensive fire insurance plans. Quick claims, affordable
            premiums, and complete peace of mind.
          </p>
          <button
            onClick={() =>
              document.getElementById("myform")?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-8 px-8 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-500 hover:scale-105 transition"
          >
            Get Your Quote
          </button>
        </div>

        {/* Right Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600607680000-f8bcb0edb0ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Fire safety"
            className="rounded-2xl shadow-xl"
          />
          <div className="absolute -bottom-5 -left-5 bg-red-600 text-white p-4 rounded-xl shadow-lg">
            🔥 Protecting 10,000+ Properties
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-12">
          Why Choose Our Fire Insurance?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaShieldAlt className="w-10 h-10 text-red-600" />,
              title: "Reliable Protection",
              desc: "Trusted by thousands across India with 24/7 claim support.",
            },
            {
              icon: <FaFileInvoiceDollar className="w-10 h-10 text-red-600" />,
              title: "Affordable Premiums",
              desc: "Flexible payment options without compromising on coverage.",
            },
            {
              icon: <FaHandsHelping className="w-10 h-10 text-red-600" />,
              title: "Fast Claim Process",
              desc: "Quick claim settlements so you can recover without stress.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-6 rounded-2xl text-center border hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-12">
          What Does Fire Insurance Cover?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              icon: <FaHome className="w-9 h-9 text-red-600" />,
              title: "Residential Properties",
              desc: "Protection for your home and valuables inside.",
            },
            {
              icon: <FaBuilding className="w-9 h-9 text-red-600" />,
              title: "Commercial Buildings",
              desc: "Shops, offices, and warehouses covered from fire risks.",
            },
            {
              icon: <FaFireExtinguisher className="w-9 h-9 text-red-600" />,
              title: "Fire Accidents",
              desc: "Covers accidental fires caused by electrical faults or mishaps.",
            },
          ].map((cover, idx) => (
            <div
              key={idx}
              className="bg-white border rounded-2xl p-6 text-center hover:shadow-md transition"
            >
              <div className="flex justify-center mb-4">{cover.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{cover.title}</h3>
              <p className="text-gray-600">{cover.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-12">
          How It Works
        </h2>
        <div className="space-y-10">
          {[
            { step: "01", title: "Get a Quote", desc: "Fill in your details and choose your plan." },
            { step: "02", title: "Make Payment", desc: "Pay securely with flexible options." },
            { step: "03", title: "Instant Coverage", desc: "Your property is insured instantly." },
            { step: "04", title: "Claim Anytime", desc: "24/7 claims support available." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-6">
              <div className="text-4xl font-bold text-red-600">{item.step}</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 text-center bg-red-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Protect What Matters Most 🔥</h2>
        <p className="text-lg mb-8">
          Don’t wait for the unexpected. Secure your home and business today.
        </p>
        <button
          onClick={() =>
            document.getElementById("myform")?.scrollIntoView({ behavior: "smooth" })
          }
          className="px-8 py-3 bg-white text-red-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Get Fire Insurance Now
        </button>
      </section>

      {/* Contact Form Section */}
      <div id="myform" className="py-16 px-6">
        <Contact purpose="Fire Insurance" />
      </div>
    </div>
  );
};

export default FireInsuranceNew;
