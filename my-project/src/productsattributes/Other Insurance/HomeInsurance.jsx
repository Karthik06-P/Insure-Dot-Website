import React from "react";
import { 
  FaHome, 
  FaShieldAlt, 
  FaClipboardCheck, 
  FaUsers, 
  FaHouseUser, 
  FaWallet 
} from "react-icons/fa";
import Contact from "../../main Pages/Contact";

const HomeInsurance = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-400 via-green-500 to-green-600 py-24 px-6 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Home Insurance <br /> For Total Peace of Mind
            </h1>
            <p className="mt-6 text-lg">
              Protect your home and everything inside with flexible and affordable home insurance plans. Easy claims and full coverage for your family.
            </p>
            <button
              onClick={() =>
                document.getElementById("homeForm")?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 px-8 py-3 bg-white text-green-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
            >
              Get Your Quote
            </button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Home protection"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white text-green-600 p-4 rounded-xl shadow-lg font-semibold">
              🏡 15,000+ Homes Protected
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-12">
          Why Choose Our Home Insurance?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaShieldAlt className="w-10 h-10 text-green-600" />,
              title: "Reliable Protection",
              desc: "Your home and family are covered from unexpected damages."
            },
            {
              icon: <FaWallet className="w-10 h-10 text-green-600" />,
              title: "Affordable Plans",
              desc: "Customized plans to fit your budget without compromising coverage."
            },
            {
              icon: <FaClipboardCheck className="w-10 h-10 text-green-600" />,
              title: "Easy Claims",
              desc: "Hassle-free claim settlements with quick approvals."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl text-center shadow-md hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-12">
          What Home Insurance Covers
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              icon: <FaHome className="w-9 h-9 text-green-600" />,
              title: "Building Structure",
              desc: "Covers damage to walls, roofs, and permanent structures."
            },
            {
              icon: <FaHouseUser className="w-9 h-9 text-green-600" />,
              title: "Home Contents",
              desc: "Furniture, electronics, and valuables protected."
            },
            {
              icon: <FaUsers className="w-9 h-9 text-green-600" />,
              title: "Personal Liability",
              desc: "Covers accidental damage or injury to others in your home."
            },
          ].map((cover, idx) => (
            <div
              key={idx}
              className="bg-white border rounded-3xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{cover.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{cover.title}</h3>
              <p className="text-gray-600">{cover.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-12">
          How Home Insurance Works
        </h2>
        <div className="space-y-10 max-w-4xl mx-auto">
          {[
            { step: "01", title: "Select Your Plan", desc: "Choose a plan that fits your home and budget." },
            { step: "02", title: "Provide Details", desc: "Submit information about your home and contents." },
            { step: "03", title: "Get Coverage", desc: "Instant coverage as soon as you complete payment." },
            { step: "04", title: "Claim When Needed", desc: "24/7 claim support ensures quick help." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-6">
              <div className="text-4xl font-bold text-green-600">{item.step}</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-green-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Secure Your Home Today 🏡</h2>
        <p className="text-lg mb-8">
          Protect your family and belongings from unexpected events with our trusted home insurance plans.
        </p>
        <button
          onClick={() =>
            document.getElementById("homeForm")?.scrollIntoView({ behavior: "smooth" })
          }
          className="px-8 py-3 bg-white text-green-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Get Home Insurance Now
        </button>
      </section>

      {/* Contact Form */}
      <div id="homeForm" className="py-16 px-6">
        <Contact purpose="Home Insurance" />
      </div>
    </div>
  );
};

export default HomeInsurance;
