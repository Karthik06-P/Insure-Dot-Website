import { useState } from "react";
import { FiPlus, FiClock } from "react-icons/fi";

export default function InsuranceProduct() {
  const [openProducts, setOpenProducts] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  // Example product options
  const productOptions = [
    {
      id: 1,
      name: "Life Insurance",
      attributes: ["Coverage", "Premiums", "Claims", "Riders", "Tax Benefits"],
    },
    {
      id: 2,
      name: "Health Insurance",
      attributes: ["Hospitalization", "Cashless", "Network", "Exclusions", "Renewal"],
    },
    {
      id: 3,
      name: "Travel Insurance",
      attributes: ["Trip Delay", "Baggage", "Medical", "Cancellation", "Support"],
    },
    {
      id: 4,
      name: "Car Insurance",
      attributes: ["Third Party", "Own Damage", "Add-ons", "Claim Process", "Discounts"],
    },
    {
      id: 5,
      name: "Home Insurance",
      attributes: ["Structure", "Contents", "Theft", "Natural Disaster", "Coverage"],
    },
  ];

  return (
    <div className="bg-sky-300 w-64 p-4">
      {/* Main menu items */}
      <div className="py-2 border-b text-center">Home</div>

      {/* Products menu */}
      <div
        className="py-2 border-b text-center flex justify-center items-center cursor-pointer"
        onClick={() => setOpenProducts(!openProducts)}
      >
        <span>Products</span>
        <FiPlus className="ml-2" />
      </div>

      {openProducts && (
        <div className="ml-4 mt-2 space-y-2">
          {productOptions.map((product) => (
            <div key={product.id}>
              {/* Sub-option with clock */}
              <div
                className="flex items-center cursor-pointer bg-sky-200 p-2 rounded-lg"
                onClick={() =>
                  setOpenSub(openSub === product.id ? null : product.id)
                }
              >
                <FiPlus className="mr-2" />
                <span>{product.name}</span>
              </div>

              {/* Attributes (expand under each product) */}
              {openSub === product.id && (
                <ul className="ml-6 mt-1 list-disc text-sm text-gray-700">
                  {product.attributes.map((attr, index) => (
                    <li key={index}>{attr}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="py-2 border-b text-center">Who We Are</div>
      <div className="py-2 border-b text-center">Benefits</div>
      <div className="py-2 border-b text-center">Contact</div>
    </div>
  );
}
