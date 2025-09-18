import React from "react";

const Sip = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Sip Investment Policy</h1>
          <p className="text-xl md:text-2xl">
            Grow your wealth steadily with InsureDot’s systematic investment plans
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            Start Your Sip
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Sip?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Consistency & Discipline</h3>
            <p className="text-gray-700">
              Sip encourages regular investments every month, helping you build wealth over time.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Rupee Cost Averaging</h3>
            <p className="text-gray-700">
              Benefit from market fluctuations by averaging the cost of your investments, reducing risk.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Compounded Growth</h3>
            <p className="text-gray-700">
              Over long periods, your investments can grow exponentially through compounding.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Steps Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How to Start a Sip</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <span className="text-3xl font-bold text-blue-600">1</span>
              <h3 className="font-semibold mt-4 mb-2">Choose a Fund</h3>
              <p className="text-gray-700 text-sm">Pick a mutual fund that fits your risk profile and goals.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <span className="text-3xl font-bold text-blue-600">2</span>
              <h3 className="font-semibold mt-4 mb-2">Decide Investment Amount</h3>
              <p className="text-gray-700 text-sm">Set a monthly Sip amount according to your financial plan.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <span className="text-3xl font-bold text-blue-600">3</span>
              <h3 className="font-semibold mt-4 mb-2">Set Duration & Frequency</h3>
              <p className="text-gray-700 text-sm">Choose how long and how often you want to invest.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <span className="text-3xl font-bold text-blue-600">4</span>
              <h3 className="font-semibold mt-4 mb-2">Start Investing</h3>
              <p className="text-gray-700 text-sm">Activate your Sip and track growth through your InsureDot account.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Sip Benefits at a Glance</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 border-l-4 border-blue-600 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Flexibility</h3>
            <p className="text-gray-700">Start, stop, or increase your Sip anytime according to your financial needs.</p>
          </div>
          <div className="p-6 border-l-4 border-blue-600 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Tax Benefits</h3>
            <p className="text-gray-700">Certain Sips may qualify for tax deductions under applicable laws.</p>
          </div>
          <div className="p-6 border-l-4 border-blue-600 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Easy Tracking</h3>
            <p className="text-gray-700">Track your investments online with InsureDot’s intuitive dashboard.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Grow Your Wealth?</h2>
        <p className="mb-6">Start your Sip today with InsureDot and take control of your financial future.</p>
        <a
          href="/contact"
          className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Start Your Sip Now
        </a>
      </section>

      {/* Footer */}
     
    </div>
  );
};

export default Sip;
