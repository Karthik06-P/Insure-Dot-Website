import React from "react";
import { DollarSign, Users, HeartHandshake, ShieldCheck } from "lucide-react";
import ContactForm from "../../main Pages/Contact";

const PensionPlan = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section (Split Layout) */}
      <section className="grid md:grid-cols-2 items-center">
        <div className="p-10 md:p-20 bg-gradient-to-br from-purple-700 to-indigo-700 text-white flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Pension Plans for a Stress-Free Retirement
          </h1>
          <p className="text-lg mb-8">
            Build a reliable retirement fund and enjoy financial independence
            during your golden years.
          </p>
          <a
            href="#form"
            className="bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition"
          >
            Start Planning
          </a>
        </div>
        <div className="h-96 md:h-full bg-[url('https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8')] bg-cover bg-center"></div>
      </section>

      {/* Vertical Timeline (Benefits) */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Our Pension Plans?
        </h2>
        <div className="relative border-l-4 border-purple-600 pl-8 space-y-10">
          {[
            {
              title: "Lifetime Income",
              desc: "Receive guaranteed income after retirement to maintain your lifestyle.",
              icon: DollarSign,
            },
            {
              title: "Family Protection",
              desc: "Ensure financial security for your loved ones even after you.",
              icon: Users,
            },
            {
              title: "Health Benefits",
              desc: "Get access to retirement-friendly health and wellness add-ons.",
              icon: HeartHandshake,
            },
            {
              title: "Assured Safety",
              desc: "Zero market risk — your retirement corpus is safe and stable.",
              icon: ShieldCheck,
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <item.icon className="w-10 h-10 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold text-xl text-indigo-700">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="bg-white py-16 shadow-inner">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { value: "25+ Years", label: "Trusted Service" },
            { value: "10 Lakh+", label: "Happy Retirees" },
            { value: "₹500 Cr+", label: "Secure Payouts" },
          ].map((stat, idx) => (
            <div key={idx} className="p-6">
              <p className="text-4xl font-bold text-purple-700 mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form (Dark Footer Style) */}
      <div
        id="form"
        className="bg-gradient-to-br from-indigo-900 to-purple-800 text-white px-6 py-20 mt-16"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Plan Your Retirement Today
          </h2>
          <ContactForm purpose="Pension Plan" />
        </div>
      </div>
    </div>
  );
};

export default PensionPlan;
