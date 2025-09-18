import React from "react";

const MedicalClaim = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-green-600 text-white py-12">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-4xl font-bold mb-2">Medical Claim Policy</h1>
          <p className="text-lg">Helping you get the care you deserve</p>
        </div>
      </header>

      {/* Policy Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Policy Overview</h2>
        <p className="mb-6 text-gray-700">
          At Insure Dot, our Medical Claim Policy ensures that you can 
          access financial assistance for eligible medical treatments. Our goal is 
          to make the claim process fast, transparent, and hassle-free.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Eligibility</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700">
          <li>The insured individual must have an active policy at the time of treatment.</li>
          <li>The medical expense must be covered under your policy plan.</li>
          <li>All required documents, including bills, prescriptions, and reports, must be submitted.</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">How to File a Medical Claim</h2>
        <ol className="list-decimal list-inside mb-6 text-gray-700">
          <li>Contact our claims department or submit a claim online through your account.</li>
          <li>Provide all necessary documents, including medical bills, prescriptions, and test reports.</li>
          <li>Fill out the claim form accurately and completely.</li>
          <li>Submit the form and documents either online or at our nearest branch.</li>
          <li>Once verified, the claim will be processed within 7-10 business days.</li>
        </ol>

        <h2 className="text-2xl font-semibold mb-4">Terms & Conditions</h2>
        <p className="mb-6 text-gray-700">
          Claims will be reimbursed according to the coverage limits of your policy. 
          Any fraudulent or incomplete claims may be rejected. For pre-existing 
          conditions, additional waiting periods may apply as per your plan.
        </p>

        <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600 mb-6">
          <p className="text-green-800 font-medium">
            ⚠️ Note: Keep copies of all submitted documents for your records. 
            Claims without proper documentation may be delayed or denied.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-8 text-center">
          <a
            href="/contact"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            File a Claim
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} [Insure Dot]. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MedicalClaim;
