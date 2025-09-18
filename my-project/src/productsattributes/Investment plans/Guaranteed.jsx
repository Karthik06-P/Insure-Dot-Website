import React from "react";
import { PiggyBank, ShieldCheck, TrendingUp } from "lucide-react";
import ContactForm from "../../main Pages/Contact";

const Guaranteed = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Guaranteed Return Plans with InsureDot
          </h1>
          <p className="text-lg mb-8">
            Secure your future with stable, risk-free returns and peace of mind.
          </p>
          <a
            href="#form"
            className="bg-white text-orange-700 px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition"
          >
            Get a Free Quote
          </a>
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Guaranteed Return Plans?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center">
            <PiggyBank className="mx-auto text-yellow-600 w-12 h-12 mb-4" />
            <h3 className="font-semibold text-xl text-orange-700 mb-2">
              Secure Savings
            </h3>
            <p className="text-gray-600">
              Grow your wealth with assured returns, free from market risks.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center">
            <ShieldCheck className="mx-auto text-yellow-600 w-12 h-12 mb-4" />
            <h3 className="font-semibold text-xl text-orange-700 mb-2">
              Guaranteed Safety
            </h3>
            <p className="text-gray-600">
              Enjoy 100% capital protection with long-term stability.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center">
            <TrendingUp className="mx-auto text-yellow-600 w-12 h-12 mb-4" />
            <h3 className="font-semibold text-xl text-orange-700 mb-2">
              Steady Growth
            </h3>
            <p className="text-gray-600">
              Ensure financial growth with predictable, consistent returns.
            </p>
          </div>
        </div>
      </section>

      {/* Zig-Zag Timeline */}
      <section className="bg-orange-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            How It Works
          </h2>
          <div className="space-y-12">
            {[
              {
                step: "1",
                title: "Select Plan",
                desc: "Choose a guaranteed return plan that aligns with your goals.",
              },
              {
                step: "2",
                title: "Invest Securely",
                desc: "Make your investment with confidence and transparency.",
              },
              {
                step: "3",
                title: "Grow Returns",
                desc: "Sit back and watch your investment steadily grow.",
              },
              {
                step: "4",
                title: "Enjoy Maturity Benefits",
                desc: "Receive assured payouts with no hidden surprises.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`flex flex-col md:flex-row items-center ${
                  idx % 2 === 0 ? "" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-lg shadow-lg">
                  {item.step}
                </div>
                <div
                  className={`md:w-1/2 mt-4 md:mt-0 md:px-8 ${
                    idx % 2 === 0 ? "text-left" : "text-right"
                  }`}
                >
                  <h3 className="font-semibold text-xl text-orange-700">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <div id="form" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Get Your Free Quote
        </h2>
        <ContactForm purpose="Guarantee Return Plan" />
      </div>
    </div>
  );
};

export default Guaranteed;
