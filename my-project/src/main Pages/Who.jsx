import React from "react";
import whoheaderimage from "../assets/home page icons/who we are header image.png";
import mission from "../assets/home page icons/mission.svg";
import vision from "../assets/home page icons/vision.svg";
import value from "../assets/home page icons/value.svg";

const Who = () => {
  let goals = [
    {
      img: mission,
      semihead: "Our Mission",
      paracontent:
        "To empower individuals, families, and businesses with financial security and peace of mind. We aim to build long-term relationships by offering innovative insurance products, exceptional service, and ethical practices — ensuring that every step of your journey is protected.",
    },
    {
      img: vision,
      semihead: "Our Vision",
      paracontent:
        "To be the most trusted and customer-centric insurance partner, redefining protection through innovation, transparency, and care. We aspire to create a future where every individual and business enjoys financial confidence, security, and the freedom to grow without fear of the unexpected.",
    },
    {
      img: value,
      semihead: "Our Values",
      paracontent:
        "✅ Trust & Integrity – Relationships built on honesty and transparency. \n✅ Customer First – Your protection and peace of mind come first. \n✅ Innovation – Embracing modern solutions to make insurance simple, accessible, and effective.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Header Image */}
      <div>
        <img
          className="w-full object-cover rounded-b-2xl shadow-md"
          src={whoheaderimage}
          alt="Who we are"
        />
      </div>

      {/* Content Section */}
      <div className="px-6 md:px-16 py-10">
        {/* Tagline */}
        <h2 className="text-center text-3xl md:text-4xl font-head font-bold text-blue-800 mb-6">
          Your Safety, Our Responsibility
        </h2>

        {/* Company Overview */}
        <h3 className="font-semibold text-2xl text-sky-600 mb-3">
          Company Overview
        </h3>
        <p className="text-gray-700 leading-relaxed">
          At <span className="font-semibold text-blue-700">Insure Dot</span>, we are dedicated to
          providing comprehensive insurance solutions that protect individuals,
          families, and businesses against life’s uncertainties. With a strong
          foundation built on trust, transparency, and customer care, we offer a
          wide portfolio of services including{" "}
          <span className="font-medium">
            Health, Life, Motor, Property, and Business Insurance
          </span>
          .
        </p>
        <p className="text-gray-700 mt-3 leading-relaxed">
          Our approach is simple — to make insurance{" "}
          <span className="font-medium">easy to understand, accessible, and reliable</span>.
          Backed by a team of experienced advisors and industry experts, we
          guide clients in choosing the right coverage that suits their needs
          and budget. Whether it’s securing your family’s future, protecting
          assets, or ensuring business continuity, we bring solutions that
          deliver peace of mind.
        </p>
        <p className="text-gray-700 mt-3 leading-relaxed">
          Driven by innovation and a customer-first philosophy,{" "}
          <span className="font-semibold text-blue-700">Insure Dot</span> continues to
          grow as a trusted insurance partner, helping thousands of clients
          achieve financial security and confidence at every stage of life.
        </p>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {goals.map((go, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition duration-300 p-6 bg-white"
            >
              <img className="w-12 mb-4" src={go.img} alt={go.semihead} />
              <h4 className="text-blue-800 text-xl font-semibold mb-3">
                {go.semihead}
              </h4>
              <p className="text-gray-700 whitespace-pre-line">{go.paracontent}</p>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-12">
          <h3 className="font-semibold text-2xl text-sky-600 mb-4">
            Why Choose Us
          </h3>
          <p className="text-gray-700 leading-relaxed">
            At <span className="font-semibold text-blue-700">Insure Dot</span>, we go beyond
            selling insurance — we deliver <span className="font-medium">peace of mind</span>.
            Our specialty lies in our <span className="font-semibold">One-Call Claim Support</span>.
            With just a single call, our dedicated team immediately takes charge
            of your claim and ensures settlement within{" "}
            <span className="font-semibold text-green-600">8 hours</span>.  
          </p>
          <p className="text-gray-700 mt-3 leading-relaxed">
            Our officers are available to assist you{" "}
            <span className="font-semibold">whenever and whatever you need</span>,
            guiding you through every step of the process with care, transparency,
            and commitment. Whether it’s selecting the right policy or resolving
            a claim quickly, we stand by you as a reliable partner.
          </p>

          <ul className="mt-5 space-y-2 text-gray-800">
            <li>✅ One-Call Claim Assistance</li>
            <li>✅ Claims Settled Within 8 Hours</li>
            <li>✅ Dedicated Officers for Complete Support</li>
            <li>✅ Always Available, Always Reliable</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Who;
