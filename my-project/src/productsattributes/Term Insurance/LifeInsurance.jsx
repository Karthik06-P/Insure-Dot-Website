import React from "react";
import { Heart, ShieldCheck, Users } from "lucide-react";
import Contact from "../../main Pages/Contact";

let a ="Life insurance"
const LifeInsurance = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Split Section */}
      <section className="grid md:grid-cols-2">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white flex flex-col justify-center px-10 py-20">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Life Insurance Plans by InsureDot
          </h1>
          <p className="text-lg mb-8">
            Protect your family’s future with flexible, affordable, and
            high-value coverage plans.
          </p>
          <a
            href="#form"
            className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition"
          >
            Get a Free Quote
          </a>
        </div>
        <div className="bg-[url('https://images.unsplash.com/photo-1553729459-efe14ef6055d')] bg-cover bg-center"></div>
      </section>

      {/* Benefits with Icons */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Life Insurance?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <Heart className="mx-auto text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-blue-700">
              Family Security
            </h3>
            <p className="text-gray-600">
              Ensure long-term financial stability for your loved ones.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <ShieldCheck className="mx-auto text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-blue-700">
              Guaranteed Cover
            </h3>
            <p className="text-gray-600">
              Reliable payout under all covered conditions without hassle.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <Users className="mx-auto text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-blue-700">
              Flexible Plans
            </h3>
            <p className="text-gray-600">
              Multiple plan options designed to match your lifestyle & goals.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Steps */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            How It Works
          </h2>
          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "Choose Plan",
                desc: "Pick a life insurance policy that suits your needs.",
              },
              {
                step: "2",
                title: "Submit Details",
                desc: "Provide necessary personal and financial information.",
              },
              {
                step: "3",
                title: "Medical Checkup",
                desc: "Complete a basic health checkup if required.",
              },
              {
                step: "4",
                title: "Activate Policy",
                desc: "Get insured instantly and secure your family’s future.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mr-4">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold text-lg text-green-700">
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
        <Contact purpose={a}/>
      </div>
    </div>
  );
};

export default LifeInsurance;
