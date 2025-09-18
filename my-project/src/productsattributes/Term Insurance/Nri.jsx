import React from "react";

const Nri = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Term Insurance for NRIs</h1>
          <p className="text-xl md:text-2xl">
            Secure your family’s future while living abroad with InsureDot’s NRI Term Insurance plans
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why NRIs Choose InsureDot</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="text-xl font-semibold mb-2 text-indigo-600">Global Coverage</h3>
            <p className="text-gray-700">Enjoy term insurance coverage irrespective of the country you reside in.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="text-xl font-semibold mb-2 text-indigo-600">Easy Premium Payment</h3>
            <p className="text-gray-700">Pay premiums in multiple currencies and modes for convenience.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="text-xl font-semibold mb-2 text-indigo-600">Flexible Plans</h3>
            <p className="text-gray-700">Choose plans tailored to your age, income, and financial goals as an NRI.</p>
          </div>
        </div>
      </section>

      {/* Coverage Highlights */}
      <section className="bg-purple-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Coverage Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">Life Cover</h3>
              <p className="text-gray-700">Protect your family with a guaranteed payout, even while abroad.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">Critical Illness</h3>
              <p className="text-gray-700">Financial assistance in case of serious medical emergencies.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">Accidental Benefit</h3>
              <p className="text-gray-700">Extra support for accidents, including overseas emergencies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How NRIs Can Get Insured</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-indigo-600">1</span>
            <h3 className="font-semibold mt-4 mb-2">Select Your Plan</h3>
            <p className="text-gray-700 text-sm">Choose a term plan suitable for your needs as an NRI.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-indigo-600">2</span>
            <h3 className="font-semibold mt-4 mb-2">Submit Documents</h3>
            <p className="text-gray-700 text-sm">Provide identity, address, and NRI proof for verification.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-indigo-600">3</span>
            <h3 className="font-semibold mt-4 mb-2">Medical Checkup (if required)</h3>
            <p className="text-gray-700 text-sm">Some plans may need a health check for approval.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <span className="text-3xl font-bold text-indigo-600">4</span>
            <h3 className="font-semibold mt-4 mb-2">Activate Policy</h3>
            <p className="text-gray-700 text-sm">Once approved, your policy becomes active immediately.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-indigo-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">Can NRIs apply from any country?</h3>
              <p className="text-gray-700 text-sm">Yes, you can apply as long as your country allows insurance investments from foreign nationals.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">What documents are required?</h3>
              <p className="text-gray-700 text-sm">Passport, NRI status proof, address proof, and identity documents are required.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold mb-2 text-indigo-600">Can premiums be paid in foreign currency?</h3>
              <p className="text-gray-700 text-sm">Yes, our plans allow premium payment in multiple currencies for convenience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Secure Your Family, Even Abroad</h2>
        <p className="mb-6">Start your NRI term insurance plan with InsureDot today and ensure peace of mind worldwide.</p>
        <a
          href="/contact"
          className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Get Your Plan Now
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        &copy; {new Date().getFullYear()} InsureDot. All rights reserved.
      </footer>
    </div>
  );
};

export default Nri;
