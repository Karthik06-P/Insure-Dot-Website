import React from "react";
import { 
  FiShield, 
  FiLock, 
  FiGlobe, 
  FiCpu, 
  FiDatabase, 
  FiActivity, 
  FiClock, 
  FiWifi 
} from "react-icons/fi";
import Contact from "../../main Pages/Contact";
const CyberInsurance = () => {
  const myform=()=>{
    const form = document.getElementById("myform");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
    }
}
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100">
      
      {/* Hero Section */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1614064647597-61187df8be5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center py-32 px-6 text-center">
        <div className="bg-black/60 absolute inset-0"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-400 drop-shadow-lg">
            Cyber Insurance for the Digital Age
          </h1>
          <p className="mt-6 text-lg text-gray-300">
            Protect yourself and your business from cyber attacks, identity theft, and data breaches.  
            Comprehensive coverage with 24/7 support worldwide.
          </p>
          <button onClick={myform} className="mt-8 px-8 py-3 bg-cyan-500 text-black font-bold rounded-xl shadow-lg hover:bg-cyan-400 hover:scale-105 transition">
            Get Protected Today
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">
          Key Cyber Insurance Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            {
              icon: <FiShield className="w-10 h-10 text-cyan-400" />,
              title: "Breach Coverage",
              desc: "Financial support against data leaks, hacks, and ransomware.",
            },
            {
              icon: <FiLock className="w-10 h-10 text-cyan-400" />,
              title: "Identity Protection",
              desc: "Safeguard your identity from fraud and digital misuse.",
            },
            {
              icon: <FiGlobe className="w-10 h-10 text-cyan-400" />,
              title: "Global Assistance",
              desc: "24/7 worldwide protection from cyber threats.",
            },
            {
              icon: <FiCpu className="w-10 h-10 text-cyan-400" />,
              title: "AI Threat Detection",
              desc: "Advanced AI-powered monitoring for real-time defense.",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-cyan-500/20 rounded-2xl p-6 text-center hover:scale-105 hover:shadow-[0_0_20px_#00FFFF] transition"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-cyan-300">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-800 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">
            Why Choose Our Cyber Insurance?
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: <FiDatabase className="w-10 h-10 text-cyan-400" />,
                title: "Data Recovery",
                desc: "Quick recovery assistance in case of data loss or corruption.",
              },
              {
                icon: <FiActivity className="w-10 h-10 text-cyan-400" />,
                title: "Risk Monitoring",
                desc: "Proactive monitoring to prevent cyber threats before they occur.",
              },
              {
                icon: <FiClock className="w-10 h-10 text-cyan-400" />,
                title: "24/7 Claim Support",
                desc: "Round-the-clock customer support and fast claim settlement.",
              },
              {
                icon: <FiWifi className="w-10 h-10 text-cyan-400" />,
                title: "Network Security",
                desc: "Protects against unauthorized access and digital breaches.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div>{benefit.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-300">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">
          How It Works
        </h2>
        <div className="space-y-10">
          {[
            { step: "1", title: "Choose Your Plan", desc: "Select a cyber insurance policy that suits your needs." },
            { step: "2", title: "Provide Details", desc: "Fill in your digital usage and risk profile." },
            { step: "3", title: "AI Risk Assessment", desc: "Our AI evaluates and tailors your coverage." },
            { step: "4", title: "Get Instant Coverage", desc: "Activate your policy and enjoy complete protection." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start">
              <span className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center font-bold text-lg mr-4">
                {item.step}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-cyan-300">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-gray-900 py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">
          Our Cyber Insurance Plans
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { plan: "Basic", price: "₹499/mo", desc: "Entry-level coverage for individuals." },
            { plan: "Premium", price: "₹999/mo", desc: "Advanced coverage with identity protection." },
            { plan: "Enterprise", price: "₹2499/mo", desc: "Complete cyber security for businesses." },
          ].map((pkg, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-cyan-500/30 rounded-2xl p-8 text-center hover:scale-105 hover:shadow-[0_0_25px_#00FFFF] transition"
            >
              <h3 className="text-xl font-bold text-cyan-300">{pkg.plan}</h3>
              <p className="mt-4 text-3xl font-extrabold">{pkg.price}</p>
              <p className="mt-3 text-gray-400">{pkg.desc}</p>
              <button className="mt-6 px-6 py-2 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
          Secure Your Digital Future Today
        </h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          Cyber threats are growing every day — don’t wait until it’s too late. Protect your digital identity,  
          finances, and business with our trusted cyber insurance plans.
        </p>
        <button  className="mt-8 px-10 py-4 bg-cyan-500 text-black font-bold rounded-xl shadow-lg hover:bg-cyan-400 hover:scale-105 transition">
          Protect Now
        </button>
      </section>
      <div id="myform">
        <Contact purpose="cyberinsurance"/>
      </div>
    </div>
  );
};

export default CyberInsurance;
