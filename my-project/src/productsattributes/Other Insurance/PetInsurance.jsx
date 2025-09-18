import React from "react";
import { 
  FaDog, 
  FaCat, 
  FaHeartbeat, 
  FaShieldAlt, 
  FaFileInvoiceDollar, 
  FaPaw 
} from "react-icons/fa";
import Contact from "../../main Pages/Contact";

const PetInsurance = () => {
  return (
    <div className="min-h-screen bg-yellow-50 text-gray-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 py-24 px-6 text-gray-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Pet Insurance <br /> Care for Your Furry Friends
            </h1>
            <p className="mt-6 text-lg">
              Ensure your pets get the best care without worrying about vet bills. Flexible plans, quick claims, and peace of mind for every pet owner.
            </p>
            <button
              onClick={() =>
                document.getElementById("petForm")?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 px-8 py-3 bg-yellow-600 text-white font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition"
            >
              Get Your Quote
            </button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617139905373-ec0f9f95aaf3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Pets"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-yellow-600 text-white p-4 rounded-xl shadow-lg font-semibold">
              🐾 Protecting 5,000+ Pets
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-12">
          Why Choose Our Pet Insurance?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaShieldAlt className="w-10 h-10 text-yellow-600" />,
              title: "Trusted Protection",
              desc: "Reliable coverage for your beloved pets with 24/7 support."
            },
            {
              icon: <FaFileInvoiceDollar className="w-10 h-10 text-yellow-600" />,
              title: "Affordable Plans",
              desc: "Flexible premiums for all types of pets and budgets."
            },
            {
              icon: <FaHeartbeat className="w-10 h-10 text-yellow-600" />,
              title: "Quick Claims",
              desc: "Fast claim processing so your pets get care without delay."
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
      <section className="py-20 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-12">
          What Pet Insurance Covers
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              icon: <FaDog className="w-9 h-9 text-yellow-600" />,
              title: "Dogs & Puppies",
              desc: "Medical, accidents, and routine care covered for dogs."
            },
            {
              icon: <FaCat className="w-9 h-9 text-yellow-600" />,
              title: "Cats & Kittens",
              desc: "Covers illnesses, emergencies, and preventive treatments."
            },
            {
              icon: <FaPaw className="w-9 h-9 text-yellow-600" />,
              title: "All Pet Types",
              desc: "Flexible plans available for rabbits, birds, and other pets."
            },
          ].map((cover, idx) => (
            <div
              key={idx}
              className="bg-yellow-50 border rounded-3xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{cover.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{cover.title}</h3>
              <p className="text-gray-600">{cover.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-12">
          How It Works
        </h2>
        <div className="space-y-10 max-w-4xl mx-auto">
          {[
            { step: "01", title: "Choose Your Plan", desc: "Pick the best plan for your pet's needs." },
            { step: "02", title: "Submit Pet Details", desc: "Provide your pet's age, breed, and medical history." },
            { step: "03", title: "Get Covered", desc: "Instant coverage after payment confirmation." },
            { step: "04", title: "Claim With Ease", desc: "Quick claims so your pet gets care promptly." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-6">
              <div className="text-4xl font-bold text-yellow-600">{item.step}</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-yellow-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Care for Your Pets Today 🐾</h2>
        <p className="text-lg mb-8">
          Protect your furry family members from unexpected medical expenses.
        </p>
        <button
          onClick={() =>
            document.getElementById("petForm")?.scrollIntoView({ behavior: "smooth" })
          }
          className="px-8 py-3 bg-white text-yellow-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Get Pet Insurance Now
        </button>
      </section>

      {/* Contact Form */}
      <div id="petForm" className="py-16 px-6">
        <Contact purpose="Pet Insurance" />
      </div>
    </div>
  );
};

export default PetInsurance;
