import { FiPlus } from "react-icons/fi";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/home page icons/insure-dot-logo.png";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io"; // close icon
import { MdArrowDropDownCircle } from "react-icons/md"; // dropdown icon
import { FaUmbrella } from "react-icons/fa6";
import { MdOutlineDirectionsCar } from "react-icons/md";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { PiDiamondsFourDuotone } from "react-icons/pi";
import { MdOutlineSavings } from "react-icons/md";

const Header = () => {
  const [openSub, setOpenSub] = useState(null);
  const [ham, setHam] = useState(false);
  const [producthover, setProducthover] = useState(false);
  const [Shade, setShade] = useState(true);
  const [openProducts, setopenProducts] = useState(false);

  const toggleHamburger = () => {
    setHam(!ham); // toggle true/false
  };

  let productDetails = [
    {
      id: 1,
      name: "Term Life Insurance",
      attributes: [
        { pname: "Life Insurance", path: "/LifeInsurance" },
        { pname: "Term Insurance For NRI", path: "/Nri" },
        { pname: "1 Crore Term Insurance", path: "/Onecrore" },
        { pname: "Term Insurance For Women", path: "/Women" },
      ],
    },
    {
      id: 2,
      name: "Investment Plans",
      attributes: [
        { pname: "Child Plans", path: "/Childplan" },
        { pname: "Guaranteed Return Plans", path: "/Guaranteed" },
        { pname: "Money Back Policy", path: "/MoneyBack" },
        { pname: "Pension Plan", path: "/PensionPlan" },
        { pname: "SIP (Systematic Investment Plan)", path: "/Sip" },
      ],
    },
    {
      id: 3,
      name: "Health Insurance",
      attributes: [
        { pname: "Book Free Home Visit", path: "/Free" },
        { pname: "Family Health Insurance", path: "/familyhealth" },
        { pname: "Maternity Insurance", path: "/Maternity" },
        { pname: "Mediclaim Policy", path: "/medicalclaim" },
      ],
    },
    {
      id: 4,
      name: "Car Insurance",
      attributes: [
        { pname: "Motor Insurance", path: "/Motor" },
        { pname: "Bike Insurance", path: "/Bike" },
        { pname: "Third Party Insurance", path: "/thirdparty" },
        { pname: "E-Bike Insurance", path: "/ebike" },
      ],
    },
    {
      id: 5,
      name: "Other Insurance",
      attributes: [
        { pname: "Travel Insurance", path: "/travelins" },
        { pname: "Cyber Insurance", path: "/cyberins" },
        { pname: "Fire Insurance", path: "/fireins" },
        { pname: "Home Insurance", path: "/homeins" },
        { pname: "Pet Insurance", path: "/perins" },
      ],
    },
  ];

  return (
    <div className="sticky top-0 z-50 bg-white">
      <header
        className={`flex justify-between items-center px-4 py-6 relative ${
          Shade ? "shadow-md" : "shadow-none"
        }`}
      >
        {/* Logo */}
        <div className="w-36 md:w-40 z-50 ">
         <Link to="/Home"><img src={logo} className="w-full " alt="logo" /></Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:block mt-2">
          <ul className="flex space-x-6 font-head relative z-50">
            <li>
              <Link to="/Home" className="nav-link">
                Home
              </Link>
            </li>

            {/* Products Dropdown */}
            <li
              className="relative group"
              onMouseEnter={() => setProducthover(true)}
              onMouseLeave={() => setProducthover(false)}
            >
              <button className="flex items-center -mt-2 nav-link">
                Products <MdArrowDropDownCircle className="ml-1 text-lg" />
              </button>
            </li>

            <li>
              <Link to="/Who" className="nav-link">
                Who We Are
              </Link>
            </li>
            <li>
              <Link to="/Benefit" className="nav-link">
                Benefits
              </Link>
            </li>
            <li>
              <Link to="/Contact" className="nav-link">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger */}
        <nav className="ml-6 md:hidden">
          {ham ? (
            <IoMdClose
              className="w-8 h-8 cursor-pointer"
              onClick={toggleHamburger}
            />
          ) : (
            <RxHamburgerMenu
              className="w-8 h-8 cursor-pointer"
              onClick={toggleHamburger}
            />
          )}
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out 
          ${ham ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="bg-sky-300 flex flex-col space-y-5 items-center font-head">
          <li className="mt-5">
            <Link to="/Home" className="nav-link-mob" onClick={toggleHamburger}>
              Home
            </Link>
          </li>
          <hr className="w-full" />

          {/* Products Expandable Menu */}
          <li className="w-full px-4">
            <button
              className="nav-link-mob flex items-center justify-center w-full"
              onClick={() => setopenProducts(!openProducts)}
            >
              Products <FiPlus className="h-6 w-7 ml-2" />
            </button>

            {openProducts && (
              <div className="ml-4 mt-2 space-y-2">
                {productDetails.map((product) => (
                  <div key={product.id}>
                    {/* Product Item */}
                    <div
                      className="flex items-center cursor-pointer bg-sky-200 p-2 rounded-lg"
                      onClick={() =>
                        setOpenSub(openSub === product.id ? null : product.id)
                      }
                    >
                      <FiPlus className="mr-2" />
                      <span>{product.name}</span>
                    </div>

                    {/* Attributes under product */}
                    {openSub === product.id && (
                      <div className="ml-6 mt-1 text-sm text-gray-700 flex flex-col space-y-1">
                        {product.attributes.map((attr, index) => (
                          <Link
                            key={index}
                            to={attr.path}
                            className="hover:text-blue-600"
                            onClick={toggleHamburger}
                          >
                            {attr.pname}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </li>

          <hr className="w-full" />
          <li>
            <Link to="/Who" className="nav-link-mob" onClick={toggleHamburger}>
              Who We Are
            </Link>
          </li>
          <hr className="w-full" />
          <li>
            <Link
              to="/Benefit"
              className="nav-link-mob"
              onClick={toggleHamburger}
            >
              Benefits
            </Link>
          </li>
          <hr className="w-full" />
          <li>
            <Link
              to="/Contact"
              className="nav-link-mob"
              onClick={toggleHamburger}
            >
              Contact
            </Link>
          </li>
          <hr className="w-full" />
        </ul>
      </div>
      {/* Products Dropdown */}
     
      <div
        onMouseEnter={() => setProducthover(true)}
        onMouseLeave={() => setProducthover(false)}
        className={`fixed left-0 top-full w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 text-gray-500 bg-white z-5 p-5 ${
          producthover ? "block" : "hidden"
        }`}
        onClick={() => {
          setProducthover(false);
        }}
        style={{ top: "10%" }} // Position it right below the header
      >
        <div>
          <div className="flex space-x-2 align-middle font-head text-sky-600 font-medium">
            <span>
              <FaUmbrella className="h-8 w-8 text-green-400" />
            </span>
            <span className="mt-1">Term Life insurance</span>
          </div>
          <div className="flex flex-col -space-y-2 mt-3 ">
            <Link to="/LifeInsurance" className="texthover">
              Life Insurance
            </Link> 
            <br />
            <Link to="/Nri" className="texthover">
              Term Insurance For NRI
            </Link>
            <br />
            <Link to="/Onecrore" className="texthover">
              1 Crore Term Insurance
            </Link>
            <br />
            <Link to="/Women" className="texthover">
              Term Insurance For Women
            </Link>
            <br />
          </div>
        </div>
        {/* one is finished */}
        <div>
          <div className="flex space-x-2 align-middle font-head text-sky-600 font-medium">
            <span>
              <MdOutlineSavings className="h-8 w-8 text-green-400" />
            </span>
            <span className="mt-1">Investment Plans</span>
          </div>
          <div className="flex flex-col -space-y-2 mt-3 ">
            <Link to="/Childplan" className="texthover">
              Child Plans
            </Link> 
            <br />
            <Link to="/Guaranteed" className="texthover">
              Guaranteed Return Plans
            </Link>
            <br />
            <Link to="/MoneyBack" className="texthover">
              Money Back Policy
            </Link>
            <br />
            <Link to="/PensionPlan" className="texthover">
              Pension Plan
            </Link>
            <br />
            <Link to="/Sip" className="texthover ">
              Sip (systamatic investment plan)
            </Link>
            <br />
          </div>
        </div>

        {/* second is finished */}
        <div>
          <div className="flex space-x-2 align-middle font-head text-sky-600 font-medium">
            <span>
              <MdOutlineHealthAndSafety className="h-8 w-8 text-green-400" />
            </span>
            <span className="mt-1">Health Insurance</span>
          </div>
          <div className="flex flex-col -space-y-2 mt-3 ">
            <Link to="/Free" className="texthover">
              Book Free Home Visit
            </Link>
            <br />
            <Link to="/familyhealth" className="texthover">
              Family Health Insurance
            </Link>{" "}
            <br />
            <Link to="/Maternity" className="texthover">
              Maternity Insurance
            </Link>
            <br />
            <Link to="/medicalclaim" className="texthover">
              Mediclaim Policy
            </Link>
            <br />
          </div>
        </div>

        {/* third finishes */}
        <div>
          <div className="flex space-x-2 align-middle font-head text-sky-600 font-medium">
            <span>
              <MdOutlineDirectionsCar className="h-8 w-8 text-green-400" />
            </span>
            <span className="mt-1">Car Insurance</span>
          </div>
          <div className="flex flex-col -space-y-2 mt-3 ">
            <Link to="/Motor" className="texthover">
              car Insurance
            </Link>
            <br />
            <Link to="/Bike" className="texthover">
              Bike Insurance
            </Link>{" "}
            <br />
            <Link to="/thirdparty" className="texthover">
              Third Party Insurance
            </Link>
            <br />
            <Link to="/ebike" className="texthover">
              E-Bike Insurance
            </Link>
            <br />
          </div>
        </div>

        {/* fourth finishes */}
        <div>
          <div className="flex space-x-2 align-middle font-head text-sky-600 font-medium">
            <span>
              <PiDiamondsFourDuotone className="h-8 w-8 text-green-400" />
            </span>
            <span className="mt-1">Other Insurance</span>
          </div>
          <div className="flex flex-col -space-y-2 mt-3 ">
            <Link to="/travelins" className="texthover">
              Travel Insurance
            </Link>
            <br />
            <Link to="/cyberins" className="texthover">
              Cyber Insurance
            </Link>
            <br />
            <Link to="/fireins" className="texthover">
              Fire Insurance
            </Link>{" "}
            <br />
            <Link to="/homeins" className="texthover">
              Home Insurance
            </Link>
            <br />
            <Link to="/perins" className="texthover">
              Pet Insurance
            </Link>
            <br />
          </div>
        </div>
      </div>
    </div> 
  );
};

export default Header;
