import React from "react";
import { Battery, Zap, ShieldCheck, Bike, HeartPulse } from "lucide-react";
import Contact from "../../main Pages/Contact";

const EbikeInsurance = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-500 via-blue-500 to-cyan-500 text-white py-20 px-8 flex flex-col items-center text-center">
        <Bike className="w-16 h-16 mb-6 animate-bounce" />
        <h1 className="text-5xl font-bold leading-tight mb-6">
          E-Bike Insurance by InsureDot
        </h1>
        <p className="text-lg max-w-2xl">
          Protect your electric ride with comprehensive and affordable coverage.
          Stay worry-free on every journey.
        </p>
        <a href="#myform" className="mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition">
          Get Covered Now
        </a>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose E-Bike Insurance?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <ShieldCheck className="w-12 h-12 text-green-600 mx-auto mb-4" />,
              title: "Comprehensive Cover",
              desc: "Protection against accidents, theft, and damages.",
            },
            {
              icon: <Battery className="w-12 h-12 text-blue-600 mx-auto mb-4" />,
              title: "Battery Protection",
              desc: "Secure coverage for costly battery replacements.",
            },
            {
              icon: <HeartPulse className="w-12 h-12 text-red-600 mx-auto mb-4" />,
              title: "Personal Accident",
              desc: "Financial security for the rider in case of mishaps.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition text-center"
            >
              {item.icon}
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            How Does It Work?
          </h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { step: "1", title: "Choose Plan", desc: "Pick the right e-bike policy." },
              { step: "2", title: "Share Details", desc: "Submit basic information." },
              { step: "3", title: "Make Payment", desc: "Pay securely online." },
              { step: "4", title: "Get Covered", desc: "Ride worry-free instantly." },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:scale-105 transition"
              >
                <span className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold mb-4">
                  {item.step}
                </span>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <Zap className="w-16 h-16 mx-auto mb-6 animate-pulse" />
        <h2 className="text-4xl font-bold mb-4">Secure Your E-Bike Today!</h2>
        <p className="mb-8 text-lg">
          Get complete peace of mind while you enjoy eco-friendly rides.
        </p>
        <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold shadow-lg hover:scale-105 transition">
          Get My E-Bike Covered
        </button>
      </section>
      <div>
          <Contact purpose="E-bike insurance" />
      </div>
    </div>
  );
};

export default EbikeInsurance;
