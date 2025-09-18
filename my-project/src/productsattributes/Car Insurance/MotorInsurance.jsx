import React, { useState } from "react";
import { ShieldCheck, Car, Wallet, HeartHandshake, Contact } from "lucide-react";
import ContactForm from "../../main Pages/Contact";
const Motorinsurance = () => {
  let a="car insurance";
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white">
      {/* Hero Section */}
      <div className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Car Insurance Made Simple 🚗
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-blue-100">
          Drive confidently with insurance plans that protect your car,
          your finances, and your peace of mind.
        </p>
      </div>

      {/* Importance Section */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Car Insurance Matters
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            More than just a legal requirement — it’s your shield against
            unexpected risks and expenses.
          </p>
        </div>
        <ul className="max-w-4xl mx-auto space-y-4 text-gray-700 text-lg leading-relaxed">
          <li>✅ Protects you financially in case of accidents or damages.</li>
          <li>✅ Covers third-party liability & keeps you safe from legal issues.</li>
          <li>✅ Provides peace of mind while driving on busy roads.</li>
          <li>✅ Helps you recover faster after unexpected incidents.</li>
        </ul>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16 px-6">
        <h3 className="text-3xl font-semibold text-center text-gray-800 mb-10">
          Key Benefits of Car Insurance
        </h3>
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <ShieldCheck className="h-12 w-12 text-blue-600" />,
              title: "Financial Protection",
              desc: "Covers repair costs & reduces financial burden.",
            },
            {
              icon: <Car className="h-12 w-12 text-green-600" />,
              title: "Damage Coverage",
              desc: "Covers your car from accidents, theft, & natural disasters.",
            },
            {
              icon: <Wallet className="h-12 w-12 text-purple-600" />,
              title: "Third-Party Liability",
              desc: "Covers legal liabilities for damages caused to others.",
            },
            {
              icon: <HeartHandshake className="h-12 w-12 text-red-600" />,
              title: "Peace of Mind",
              desc: "Drive stress-free knowing you’re financially secure.",
            },
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transition"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h4 className="text-lg font-semibold mb-2">{benefit.title}</h4>
              <p className="text-sm text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-gray-700 font-medium">
          ✅ Stay safe. ✅ Stay legal. ✅ Stay protected.
        </p>
      </div>
    <div>
       <ContactForm purpose="car insurance"/>
    </div>
    </div>

  );
};

export default Motorinsurance;
