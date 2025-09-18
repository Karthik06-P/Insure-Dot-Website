import Contact from "../../main Pages/Contact";

const MetarnityInsurance = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Metarnity Insurance
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Comprehensive coverage for expecting mothers and new families
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Metarnity Insurance?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4 text-blue-500">🤰</div>
              <h3 className="text-xl font-semibold mb-2">Pregnancy Coverage</h3>
              <p className="text-gray-600">
                Comprehensive prenatal, delivery, and postnatal care coverage
                for peace of mind.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4 text-blue-500">👶</div>
              <h3 className="text-xl font-semibold mb-2">Newborn Protection</h3>
              <p className="text-gray-600">
                Automatic coverage for your newborn from day one with no
                additional paperwork.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4 text-blue-500">💊</div>
              <h3 className="text-xl font-semibold mb-2">Flexible Plans</h3>
              <p className="text-gray-600">
                Customizable plans that grow with your family's changing needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Section */}
      <div className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Comprehensive Coverage Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">
                <i className="fas fa-baby-carriage mr-2"></i>
                Maternity Care
              </h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Prenatal and postnatal doctor visits</li>
                <li>Ultrasounds and diagnostic tests</li>
                <li>Hospital delivery coverage</li>
                <li>Complications during pregnancy</li>
                <li>Lactation consulting services</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">
                <i className="fas fa-heartbeat mr-2"></i>
                Newborn Care
              </h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Well-baby checkups and vaccinations</li>
                <li>Newborn screening tests</li>
                <li>NICU coverage if needed</li>
                <li>Pediatric care for the first year</li>
                <li>Developmental assessments</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">★★★★★</div>
              </div>
              <p className="text-gray-700 italic mb-4">
                "Metarnity Insurance made my pregnancy journey stress-free.
                Their coverage is comprehensive, and I never had to worry about
                unexpected medical bills."
              </p>
              <div className="flex items-center">
                <div className="bg-blue-200 rounded-full h-10 w-10 flex items-center justify-center mr-3">
                  <span className="text-blue-800 font-semibold">SM</span>
                </div>
                <div>
                  <p className="font-semibold">Sarah Mitchell</p>
                  <p className="text-sm text-gray-600">First-time mom</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">★★★★★</div>
              </div>
              <p className="text-gray-700 italic mb-4">
                "The newborn coverage was a lifesaver! When our baby needed
                extra care after birth, Metarnity covered everything without any
                hassle."
              </p>
              <div className="flex items-center">
                <div className="bg-blue-200 rounded-full h-10 w-10 flex items-center justify-center mr-3">
                  <span className="text-blue-800 font-semibold">JR</span>
                </div>
                <div>
                  <p className="font-semibold">James Rodriguez</p>
                  <p className="text-sm text-gray-600">New father</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Contact purpose="Maternity Insurance" />
      </div>
    </div>
  );
};

export default MetarnityInsurance;
