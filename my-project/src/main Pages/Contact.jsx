import React, { useState } from "react";

const Contact= ({ purpose = "general" }) => {   // 👈 use prop here
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // validation function (no change)
  const validateForm = (formData) => {
    let newErrors = {};

    if (!formData.get("name")?.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.get("email")?.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.get("email"))) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.get("phone")?.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(formData.get("phone"))) {
      newErrors.phone = "Invalid phone number";
    }

    return newErrors;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("⚠️ Please fix the errors and try again.");
      return;
    }

    formData.append("access_key", "9d416474-c174-4813-86d3-4701fb1cbdb2");

    const json = JSON.stringify(Object.fromEntries(formData));
    setStatus("⏳ Sending...");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      }).then((res) => res.json());

      if (res.success) {
        setStatus("✅ Request submitted successfully!");
        event.target.reset();
        setErrors({});
      } else {
        setStatus("❌ Failed to send. Try again later.");
      }
    } catch (error) {
      setStatus("❌ Failed to send. Try again later.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-800 rounded-2xl shadow-xl p-10 mb-16 my-7">
      <h2 className="text-2xl font-semibold text-center mb-6">Request Quote</h2>

      {status && (
        <div
          className={`mb-4 p-3 rounded-md text-sm font-medium text-center border ${
            status.includes("✅")
              ? "bg-green-50 text-green-800 border-green-200"
              : status.includes("❌") || status.includes("⚠️")
              ? "bg-red-50 text-red-800 border-red-200"
              : "bg-blue-50 text-blue-800 border-blue-200"
          }`}
        >
          {status}
        </div>
      )}

      <form
        onSubmit={onSubmit}
        noValidate
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {[
          { label: "Full Name", name: "name", type: "text", placeholder: "John Doe" },
          { label: "Email", name: "email", type: "email", placeholder: "you@example.com" },
          { label: "Phone", name: "phone", type: "tel", placeholder: "+91 98765 43210" },
        ].map((field, idx) => (
          <div key={idx}>
            <label className="block text-sm font-medium mb-1">{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors[field.name] && (
              <p className="text-xs text-red-600">{errors[field.name]}</p>
            )}
          </div>
        ))}

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            rows={4}
            placeholder="Any specific details..."
            className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* ✅ Now this gets the prop value */}
        <input type="hidden" name="purpose" value={purpose} />

        <div className="md:col-span-2 flex justify-center">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition"
          >
            Get Quote
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
