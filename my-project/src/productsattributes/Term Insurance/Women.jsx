import React from "react";

const Women = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Term Insurance for Women</h1>
          <p className="text-xl md:text-2xl">
            Protect yourself and your loved ones with InsureDot’s tailored term insurance plans.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block bg-white text-pink-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            Get Your Plan
          </a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Term Insurance for Women?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-pink-600">Financial Security</h3>
            <p className="text-gray-700">
              Ensure your family’s financial stability in case of unforeseen circumstances.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-pink-600">Affordable Premiums</h3>
            <p className="text-gray-700">
              Plans designed specifically for women with flexible and cost-effective premiums.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-pink-600">Comprehensive Coverage</h3>
            <p className="text-gray-700">
              Coverage includes life, critical illness, and additional benefits tailored for women.
            </p>
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="bg-pink-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Coverage Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-pink-600">Life Cover</h3>
              <p className="text-gray-700">Secure your family’s future with a guaranteed payout.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-pink-600">Critical Illness</h3>
              <p className="text-gray-700">Protect yourself from unforeseen medical emergencies.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-pink-600">Accidental Benefit</h3>
              <p className="text-gray-700">Additional financial support in case of accidents.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How to Get Insured</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-pink-600">1</span>
            <h3 className="font-semibold mt-4 mb-2">Choose Your Plan</h3>
            <p className="text-gray-700 text-sm">Pick a term insurance plan that fits your needs.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-pink-600">2</span>
            <h3 className="font-semibold mt-4 mb-2">Fill Application</h3>
            <p className="text-gray-700 text-sm">Provide accurate details for smooth processing.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-pink-600">3</span>
            <h3 className="font-semibold mt-4 mb-2">Medical Checkup</h3>
            <p className="text-gray-700 text-sm">Some plans may require a health checkup for approval.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-pink-600">4</span>
            <h3 className="font-semibold mt-4 mb-2">Get Coverage</h3>
            <p className="text-gray-700 text-sm">Once approved, your policy becomes active immediately.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-pink-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Secure Your Future Today</h2>
        <p className="mb-6">Start your term insurance plan with InsureDot and protect what matters most.</p>
        <a
          href="/contact"
          className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Get Your Plan Now
        </a>
      </section>
 
    </div>
  );
};

export default Women;
