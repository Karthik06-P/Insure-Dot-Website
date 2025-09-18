import React from "react";
import { CiClock2, CiWallet } from "react-icons/ci";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { AiOutlineCustomerService, AiOutlineSafetyCertificate } from "react-icons/ai";
import { motion } from "framer-motion";

const Benefis = () => {
  const benefits = [
    {
      Icon: CiClock2,
      head: "Quick & Hassle-Free Claims",
      desc: "We understand time is precious. That’s why our streamlined claim process ensures you receive support and settlement without unnecessary delays.",
    },
    {
      Icon: CiWallet,
      head: "Affordable Premiums",
      desc: "We design insurance plans that balance protection with affordability, ensuring you and your family stay secure without financial strain.",
    },
    {
      Icon: AiOutlineCustomerService,
      head: "24/7 Customer Support",
      desc: "Day or night, our support team is always available to guide you and provide assistance whenever you need it.",
    },
    {
      Icon: MdOutlineVerifiedUser,
      head: "Comprehensive Coverage Options",
      desc: "From health and life to motor and business insurance — we provide a wide portfolio of policies to meet all your protection needs under one roof.",
    },
    {
      Icon: AiOutlineSafetyCertificate,
      head: "Trusted & Secure",
      desc: "We maintain the highest standards of security and compliance, giving you peace of mind knowing your investments are safe.",
    },
    {
      Icon: CiClock2,
      head: "Easy Policy Management",
      desc: "Manage your policies, view claims, and track your coverage effortlessly through our intuitive online platform.",
    },
  ];

  const sections = [
    {
      title: "Why Choose Us for Your Insurance Needs",
      desc: "We go beyond just offering insurance policies. At our core, we aim to provide peace of mind, financial security, and a partner who truly cares about your well-being. Our services are designed to simplify the complexities of insurance, ensuring that you receive maximum protection with minimum hassle.",
    },
    {
      title: "Protection, Peace of Mind, and More",
      desc: "Life is unpredictable, but your security shouldn’t be. Our plans are crafted to safeguard your family, health, and assets, giving you the confidence to focus on what truly matters. From quick claim settlements to comprehensive coverage, we are here to support you every step of the way.",
    },
    {
      title: "Smart Insurance, Simplified",
      desc: "Navigating insurance can be confusing, but we make it simple. With user-friendly policies, transparent terms, and easy online management, you can access your coverage anytime, anywhere. Smart solutions for modern living — that’s our promise.",
    },
    {
      title: "Your Trusted Partner in Every Step",
      desc: "We don’t just sell policies; we build relationships. Whether it’s choosing the right plan, filing a claim, or understanding your coverage, our dedicated team is always by your side. Reliability, honesty, and customer-first service define everything we do.",
    },
    {
      title: "Comprehensive Solutions for Every Stage of Life",
      desc: "From health and life insurance to motor and business coverage, we offer a wide range of policies tailored to your unique needs. No matter your age, lifestyle, or occupation, our solutions are designed to protect you and your loved ones throughout life’s journey.",
    },
    {
      title: "Support That Goes Beyond Policies",
      desc: "Our 24/7 customer support ensures that help is never far away. Whether you have a question, need assistance with a claim, or require guidance on your policy, our team is ready to provide personalized support and quick resolutions.",
    },
    {
      title: "Insurance Built on Integrity and Care",
      desc: "Trust is the foundation of our business. We operate with transparency, ethical practices, and a genuine commitment to our clients. Every policy we provide is backed by a promise to protect what matters most to you.",
    },
    {
      title: "Tailored Plans for Your Unique Needs",
      desc: "No two customers are the same. That’s why we offer flexible plans that adapt to your lifestyle, budget, and priorities. With customizable options, you get exactly the coverage you need without paying for what you don’t.",
    },
    {
      title: "Trusted by Thousands Across the Nation",
      desc: "Over the years, we have earned the trust of countless clients who rely on us for their insurance needs. Our commitment to excellence, efficiency, and customer satisfaction makes us a preferred partner for families and businesses alike.",
    },
  ];

  // Motion Variants for animation
  const variants = {
    hiddenLeft: { opacity: 0, x: -100 },
    hiddenRight: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="mx-5 md:mx-10 my-16">
      {/* Benefits Section */}
      <h2 className="text-center text-2xl md:text-3xl font-semibold text-sky-600 mb-4">
        Benefits of Choosing Us
      </h2>
      <p className="text-center text-gray-700 mb-10">
        Experience more than just insurance — gain confidence, protection, and a partner who truly cares.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-16">
        {benefits.map((benefit, index) => {
          const Icon = benefit.Icon;
          const direction = index % 2 === 0 ? "hiddenLeft" : "hiddenRight"; // alternate directions
          return (
            <motion.div
              key={index}
              initial={direction}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={variants}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="border border-gray-200 shadow-md rounded-xl p-5 hover:shadow-lg transition duration-300 flex flex-col items-center text-center bg-white"
            >
              <Icon className="text-sky-500 text-4xl mb-4" />
              <h3 className="text-lg font-semibold text-blue-800">{benefit.head}</h3>
              <p className="text-gray-600 mt-2">{benefit.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Descriptive Sections */}
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <h1 className="text-3xl md:text-4xl font-bold text-sky-600 text-center mb-10">
          Why People Choose Us
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={index % 2 === 0 ? "hiddenLeft" : "hiddenRight"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={variants}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="p-6 border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition duration-300 bg-white"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-blue-800 mb-3">
                {section.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{section.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefis;
