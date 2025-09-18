import React, { useEffect } from "react";
import {
  FaHeartbeat,
  FaUmbrellaBeach,
  FaShieldAlt,
  FaDollarSign,
  FaHeadset,
  FaGlobeAmericas,
  FaCheckCircle,
  FaCheck,
} from "react-icons/fa";
import Contact from "../../main Pages/Contact";

const TravelInsurance = () => {
  useEffect(() => {
    // Hover effects for plan cards
    const planCards = document.querySelectorAll(".plan-card");
    planCards.forEach((card) => {
      card.addEventListener("mouseenter", function () {
        this.classList.add("shadow-lg");
      });
      card.addEventListener("mouseleave", function () {
        this.classList.remove("shadow-lg");
      });
    });
  }, []);

  return (
    <div className="antialiased text-gray-800 font-inter bg-gradient-to-br from-sky-50 to-sky-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center justify-between mb-16 lg:mb-24">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Travel with <span className="text-blue-600">Confidence</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Comprehensive travel insurance that protects you from unexpected
              events during your journeys. Explore the world with peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#myform" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center">
                <FaUmbrellaBeach className="mr-2" /> Get Instant Quote
              </a>
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-6 rounded-lg transition duration-300 flex items-center">
                <FaShieldAlt className="mr-2" /> Learn More
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center relative">
            <div className="relative w-full max-w-md">
              {/* Floating cards */}
              <div className="floating absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 w-64">
                <div className="flex items-center mb-3">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <FaHeartbeat className="text-green-600" />
                  </div>
                  <h3 className="font-semibold">Medical Coverage</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Emergency medical expenses covered
                </p>
              </div>

              <div className="floating absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 w-64">
                <div className="flex items-center mb-3">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <FaUmbrellaBeach className="text-blue-600" />
                  </div>
                  <h3 className="font-semibold">Trip Protection</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Cancellation and delay coverage
                </p>
              </div>

              {/* Main Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-xl mb-6 text-white">
                  <div className="flex justify-center mb-4">
                    <FaGlobeAmericas className="text-5xl" />
                  </div>
                  <h3 className="text-xl font-bold text-center">
                    Worldwide Coverage
                  </h3>
                  <p className="text-center mt-2">
                    Protection wherever you travel
                  </p>
                </div>

                <div className="flex justify-center mb-4">
                  <span className="text-4xl font-bold text-gray-900">₹30000</span>
                  <span className="text-lg text-gray-600 self-end mb-1">
                    /trip
                  </span>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition duration-300 mb-6">
                  Select Plan
                </button>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <FaCheckCircle className="text-green-500 mr-2" />
                    <span className="text-gray-700">Emergency medical</span>
                  </div>
                  <div className="flex items-center">
                    <FaCheckCircle className="text-green-500 mr-2" />
                    <span className="text-gray-700">Trip cancellation</span>
                  </div>
                  <div className="flex items-center">
                    <FaCheckCircle className="text-green-500 mr-2" />
                    <span className="text-gray-700">Lost luggage</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-10 mb-24">
          {[
            {
              icon: <FaShieldAlt className="text-xl" />,
              title: "Comprehensive Protection",
              desc: "Coverage for medical, trip, and personal belongings.",
            },
            {
              icon: <FaDollarSign className="text-xl" />,
              title: "Affordable Plans",
              desc: "Choose flexible options that fit your budget.",
            },
            {
              icon: <FaHeadset className="text-xl" />,
              title: "24/7 Support",
              desc: "Assistance whenever and wherever you need it.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="bg-blue-100 p-4 rounded-full w-14 h-14 flex items-center justify-center mb-6 text-blue-600">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Plans Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose Your Plan
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Basic",
                price: "₹1900",
                features: ["Medical up to ₹1000", "Trip delay", "Lost baggage"],
              },
              {
                name: "Standard",
                price: "₹3900",
                features: [
                  "Medical up to ₹5000",
                  "Trip cancellation",
                  "Lost baggage + delay",
                ],
              },
              {
                name: "Premium",
                price: "₹6900",
                features: [
                  "Medical up to ₹10000",
                  "Full trip cancellation",
                  "All baggage protection",
                ],
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className="plan-card bg-white p-8 rounded-xl shadow-sm border border-gray-200 transition"
              >
                <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <FaCheck className="text-green-500 mr-2" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                  Select {plan.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "The travel insurance saved me thousands in medical expenses abroad. Highly recommend!",
                name: "Sarah M.",
              },
              {
                quote:
                  "I had to cancel my trip due to an emergency, and they refunded everything. Amazing support!",
                name: "James L.",
              },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-gray-600 mb-4 italic">“{t.quote}”</p>
                <div className="font-semibold">{t.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              {
                q: "Do I really need travel insurance?",
                a: "Yes, it protects you against medical emergencies, trip cancellations, and lost baggage.",
              },
              {
                q: "Can I buy travel insurance last minute?",
                a: "Yes, policies can be purchased even a day before your trip starts.",
              },
              {
                q: "Does it cover COVID-19?",
                a: "Yes, most plans cover COVID-19 related emergencies.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Travel Worry-Free?</h2>
          <p className="mb-8 text-lg">
            Get your travel insurance today and explore with peace of mind.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow-md hover:scale-105 transition">
            Get Your Quote
          </button>
        </section>
      </div>
      <div id="myform">
        <Contact purpose="travel insurance"/>
      </div>
    </div>
  );
};

export default TravelInsurance;
