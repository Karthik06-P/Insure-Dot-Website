import React from "react";

const MoneyBack = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-4xl font-bold mb-2">Money Back Policy</h1>
          <p className="text-lg">Your satisfaction is our top priority</p>
        </div>
      </header>

      {/* Policy Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <p className="mb-6 text-gray-700">
          At Insure Dot, we are committed to ensuring your satisfaction. 
          Our Money Back Policy allows you to request a full refund if you are 
          not completely satisfied with your purchase within the specified period.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Eligibility</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700">
          <li>Request must be made within 30 days of purchase.</li>
          <li>The product/service must be in original condition.</li>
          <li>Proof of purchase (invoice/receipt) is required.</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">How to Request a Refund</h2>
        <ol className="list-decimal list-inside mb-6 text-gray-700">
          <li>Contact our support team via email or phone.</li>
          <li>Provide your purchase details and reason for the refund.</li>
          <li>Follow the instructions provided by our support staff.</li>
          <li>Once approved, the refund will be processed within 5-7 business days.</li>
        </ol>

        <h2 className="text-2xl font-semibold mb-4">Terms & Conditions</h2>
        <p className="mb-6 text-gray-700">
          Refunds are applicable only to products/services purchased directly 
          from [Your Company Name]. Refunds do not apply to third-party purchases, 
          discounts, or promotional offers unless stated otherwise.
        </p>

        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
          <p className="text-blue-800 font-medium">
            ⚠️ Note: We reserve the right to reject refund requests that do not 
            meet the policy criteria.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-8 text-center">
          <a
            href="/contact"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Contact Support
          </a>
        </div>
      </section>

  
    </div>
  );
};

export default MoneyBack;
