import React, { useState } from "react";
import { HeartPulse, Shield, Users, Ambulance, Calendar, Clock, CheckCircle } from "lucide-react";
import Contact from "../../main Pages/Contact";
const FamilyHealth = () => {
 

  // Coverage items data
  const coverageItems = [
    {
      icon: <HeartPulse className="w-10 h-10 text-teal-600" />,
      title: "Hospitalization",
      description: "Full coverage for room charges, ICU, doctor fees, and nursing expenses"
    },
    {
      icon: <Shield className="w-10 h-10 text-teal-600" />,
      title: "Medicines & Drugs",
      description: "Coverage for medicines during hospitalization and 30 days post-discharge"
    },
    {
      icon: <Users className="w-10 h-10 text-teal-600" />,
      title: "Diagnostic Tests",
      description: "Blood tests, X-rays, MRI, CT scans and other diagnostic procedures"
    },
    {
      icon: <Ambulance className="w-10 h-10 text-teal-600" />,
      title: "Ambulance Services",
      description: "Emergency ambulance coverage up to ₹5,000 per hospitalization"
    },
    {
      icon: <Calendar className="w-10 h-10 text-teal-600" />,
      title: "Day Care Procedures",
      description: "Coverage for treatments that require less than 24 hours hospitalization"
    },
    {
      icon: <Clock className="w-10 h-10 text-teal-600" />,
      title: "Pre & Post Hospitalization",
      description: "Expenses covered 30 days before and 60 days after hospitalization"
    }
  ];

  // Insurance plans data
  const insurancePlans = [
    {
      name: "Basic Family",
      description: "Essential coverage for nuclear families",
      price: "899",
      coverage: "5 Lakhs",
      features: [
        "2 Adults + 2 Children",
        "Room rent: ₹5,000 per day",
        "Free health checkup every 2 years",
        "Pre-existing diseases after 2 years"
      ]
    },
    {
      name: "Complete Family",
      description: "Comprehensive protection for larger families",
      price: "1,499",
      coverage: "10 Lakhs",
      features: [
        "2 Adults + 3 Children + Parents",
        "Room rent: ₹7,500 per day",
        "Free health checkup annually",
        "Pre-existing diseases after 1 year",
        "Maternity cover (after 2 years)"
      ],
      popular: true
    },
    {
      name: "Elite Family",
      description: "Premium coverage with additional benefits",
      price: "2,299",
      coverage: "25 Lakhs",
      features: [
        "2 Adults + 3 Children + Parents",
        "Private room coverage",
        "Comprehensive health checkup annually",
        "Pre-existing diseases after 1 year",
        "Maternity cover (after 1 year)",
        "International treatment coverage"
      ]
    }
  ];

  // Benefits data
  const benefits = [
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "Tax Benefits",
      description: "Save up to ₹75,000 on taxes under Section 80D of the Income Tax Act"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "Lifetime Renewability",
      description: "Continue your policy without age restrictions with lifelong protection"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "No Claim Bonus",
      description: "Get up to 50% increase in sum insured for every claim-free year"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "Preventive Care",
      description: "Regular health checkups to detect issues before they become serious"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "Extensive Network",
      description: "Access to 10,000+ hospitals across India for cashless treatment"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-teal-600" />,
      title: "Quick Claims",
      description: "Fast-track claims processing with most claims settled within 2 hours"
    }
  ];

  const redirect=()=>{
window.location.href="./contact"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-teal-700 to-teal-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Complete Health Protection for Your Entire Family
              </h1>
              <p className="text-xl mb-8 text-teal-100">
                Comprehensive health insurance that covers you, your spouse, children, and even your parents with one simple plan.
              </p>
              <button onClick={()=>{redirect()}} className="bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-teal-50 transition-transform transform hover:scale-105">
                Get Your Free Quote
              </button>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-md">
                <div className="bg-white rounded-xl shadow-lg p-6 text-teal-900">
                  <h3 className="text-xl font-bold mb-4">Family Health Coverage</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-teal-500 mr-3" />
                      <span>Coverage for 2 adults + 3 children</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-teal-500 mr-3" />
                      <span>Parents included at no extra cost</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-teal-500 mr-3" />
                      <span>Cashless hospitalization</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-teal-500 mr-3" />
                      <span>Annual health checkups</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-teal-200">
                    <p className="text-sm text-teal-600">Starting at just</p>
                    <p className="text-2xl font-bold">₹899<span className="text-sm font-normal">/month</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-teal-900">What's Covered</h2>
          <p className="text-center text-teal-700 max-w-2xl mx-auto mb-12">
            Comprehensive coverage for all your family's healthcare needs
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coverageItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-teal-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-teal-800">{item.title}</h3>
                <p className="text-teal-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-16 bg-teal-50 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-teal-900">Choose Your Plan</h2>
          <p className="text-center text-teal-700 max-w-2xl mx-auto mb-12">
            Flexible health insurance plans designed for families of all sizes
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insurancePlans.map((plan, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-md p-6 ${plan.popular ? 'ring-2 ring-teal-500 relative' : ''}`}>
                {plan.popular && (
                  <div className="bg-teal-500 text-white text-sm font-bold px-4 py-1 rounded-full absolute -top-3 left-1/2 transform -translate-x-1/2">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-center mb-2 text-teal-800">{plan.name}</h3>
                <p className="text-center text-teal-600 mb-6">{plan.description}</p>
                
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-teal-700">₹{plan.price}</span>
                  <span className="text-teal-600">/month</span>
                </div>
                
                <div className="text-center mb-6">
                  <span className="text-lg font-semibold">Coverage: ₹{plan.coverage}</span>
                </div>
                
                <ul className="mb-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-teal-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-teal-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-semibold ${
                  plan.popular 
                    ? 'bg-teal-600 text-white hover:bg-teal-700' 
                    : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                } transition`}>
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-teal-900">Why Choose Us</h2>
          <p className="text-center text-teal-700 max-w-2xl mx-auto mb-12">
            Experience the peace of mind that comes with comprehensive family health coverage
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-teal-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-teal-800 mb-2">{benefit.title}</h3>
                  <p className="text-teal-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-4">
            <p className="text-4xl font-bold mb-2">25+</p>
            <p className="text-teal-100">Years of Trusted Service</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold mb-2">10 Lakh+</p>
            <p className="text-teal-100">Happy Families</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold mb-2">500 Cr+</p>
            <p className="text-teal-100">Claims Paid</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold mb-2">10,000+</p>
            <p className="text-teal-100">Network Hospitals</p>
          </div>
        </div>
      </div>
      <div>
        <Contact purpose="Family Health Insurance"/>
      </div>
    </div>
  );
};

export default FamilyHealth;