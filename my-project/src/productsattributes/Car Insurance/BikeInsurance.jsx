import React from "react";
 import { ShieldCheck,Bike,Wallet,HeartHandshake } from 'lucide-react';
import ContactForm from "../../main Pages/Contact";

const BikeInsurance = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 text-white">
      {/* Hero Section */}
      <div className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bike Insurance Made Easy 🏍️
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-green-100">
          Protect your bike, yourself, and your finances with our comprehensive plans. Ride freely with complete peace of mind.
        </p>
      </div>

      {/* Importance Section */}
      <div className="bg-white/90 py-16 px-6 rounded-t-3xl">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Bike Insurance is Essential
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Beyond being mandatory by law, bike insurance protects you from accidents, theft, and unexpected expenses.
          </p>
        </div>
        <ul className="max-w-4xl mx-auto space-y-4 text-gray-700 text-lg leading-relaxed list-disc list-inside">
          <li>✅ Financial protection for damages and accidents.</li>
          <li>✅ Third-party liability coverage for legal safety.</li>
          <li>✅ Protection against theft, fire, and natural calamities.</li>
          <li>✅ Peace of mind every time you hit the road.</li>
        </ul>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-50 py-16 px-6">
        <h3 className="text-3xl font-semibold text-center text-gray-800 mb-10">
          Key Benefits of Bike Insurance
        </h3>
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <ShieldCheck className="h-12 w-12 text-green-600" />,
              title: "Financial Protection",
              desc: "Covers repairs & reduces the burden of unexpected costs.",
            },
            {
              icon: <Bike className="h-12 w-12 text-blue-600" />,
              title: "Accident & Theft Coverage",
              desc: "Safeguards your bike from accidents, theft, and fire.",
            },
            {
              icon: <Wallet className="h-12 w-12 text-purple-600" />,
              title: "Third-Party Liability",
              desc: "Legal protection in case of damages caused to others.",
            },
            {
              icon: <HeartHandshake className="h-12 w-12 text-red-600" />,
              title: "Peace of Mind",
              desc: "Ride stress-free knowing you’re financially secure.",
            },
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transition"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h4 className="text-lg font-semibold mb-2">{benefit.title}</h4>
              <p className="text-sm text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-gray-700 font-medium">
          ✅ Stay safe. ✅ Ride legal. ✅ Stay protected.
        </p>
      </div>

      {/* Quote Section */}
      <div className="py-16 px-6 bg-gradient-to-br from-green-500 via-green-600 to-emerald-700">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-white">
          Get Your Bike Insurance Quote Today
        </h2>
        <p className="max-w-2xl mx-auto text-center text-lg text-green-100 mb-12">
          Fill out the form below and our team will get back to you with the best insurance plan suited for your bike.
        </p>

        {/* Contact Form */}
        <ContactForm purpose="bike insurance" />
      </div>
    </div>
  );
};

export default BikeInsurance;
