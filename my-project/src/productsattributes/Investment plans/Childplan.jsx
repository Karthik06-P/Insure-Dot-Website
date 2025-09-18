import React from "react";
import { GraduationCap, PiggyBank, ShieldCheck, BookOpen } from "lucide-react";
import Contact from "../../main Pages/Contact";

let a="child plan";
const Childplan = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Child Insurance Plans by InsureDot
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Secure your child’s education, dreams, and future with our specially
            designed child plans.
          </p>
          <a
            href="#form"
            className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition"
          >
            Get a Free Quote
          </a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Child Plans?
        </h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <GraduationCap className="mx-auto text-blue-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg text-green-700 mb-2">
              Education Security
            </h3>
            <p className="text-gray-600 text-sm">
              Ensure your child’s higher education is never compromised.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <PiggyBank className="mx-auto text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg text-blue-700 mb-2">
              Wealth Creation
            </h3>
            <p className="text-gray-600 text-sm">
              Grow savings systematically to support your child’s milestones.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <ShieldCheck className="mx-auto text-blue-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg text-green-700 mb-2">
              Financial Protection
            </h3>
            <p className="text-gray-600 text-sm">
              Ensure financial stability even in your absence.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <BookOpen className="mx-auto text-green-600 w-10 h-10 mb-4" />
            <h3 className="font-semibold text-lg text-blue-700 mb-2">
              Future Readiness
            </h3>
            <p className="text-gray-600 text-sm">
              Prepare funds for education, marriage, or career aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            How Child Plans Work
          </h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              {
                step: "1",
                title: "Select Plan",
                desc: "Choose the child plan that matches your future goals.",
              },
              {
                step: "2",
                title: "Pay Premium",
                desc: "Invest regularly with flexible premium options.",
              },
              {
                step: "3",
                title: "Secure Growth",
                desc: "Build savings with insurance and market-linked growth.",
              },
              {
                step: "4",
                title: "Future Payout",
                desc: "Receive lump sum at maturity for your child’s needs.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <span className="text-3xl font-bold text-green-600">
                  {item.step}
                </span>
                <h3 className="font-semibold text-lg text-blue-700 mt-3 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <div id="form" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Get a Free Child Plan Quote
        </h2>
        <Contact purpose={a} />
      </div>
    </div>
  );
};

export default Childplan;
