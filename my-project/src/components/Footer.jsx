import React from "react";
import logo from "../assets/home page icons/insure-dot-logo.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import { MdOutlineEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
const Footer = () => {
  return (
    <div>
      <div className="bg-sky-200 text-gray-700 pb-5">
        <div className="grid grid-cols-1 overflow-x-hidden  md:grid-cols-5 md:gap-4 mx-10">
          {/* first grid logo vision mission socialmedia */}
          <div>
            <img
              src={logo}
              className="max-w-[150px] h-auto object-contain pt-8"
              alt="logo"
            />
            <br />
            <h2 className="footersub">Vision</h2>
            <p>
              Our vision is to become the most trusted general insurer for a
              transforming India.
            </p>
            <br />
            <h2 className="footersub">Mission</h2>
            <p>
              Our mission is to provide simple and innovative general insurance
              solutions, be responsive to our customers' needs and build a
              sustainable business for the future.
            </p>
            <br />
            <h2 className="footersub">we are socially active!</h2>
            <div className="grid grid-cols-4 gap-4 mt-2">
              <div>
                <a
                  href="https://www.facebook.com/profile.php?id=61578964181452"
                  target="_blank"
                >
                  <FaFacebookF className="socialmediaiconstylefooter" />
                </a>
              </div>
              <div>
                <a href="https://www.instagram.com/insuredot/" target="_blank">
                  <FaInstagram className="socialmediaiconstylefooter" />
                </a>
              </div>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=askinsuredot@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MdOutlineEmail className="socialmediaiconstylefooter" />
              </a>
              <div>
                <a
                  href="https://www.youtube.com/@paisaadviserdotcom"
                  target="_blank"
                >
                  <FaYoutube className="socialmediaiconstylefooter" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-7 pro">
            <h2 className="footersub ">products</h2>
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
          </div>
          <div className="pro">
            <h2 className="footersub mt-10">company</h2>
            <Link to="/Who" className="texthover">
              Who We Are
            </Link>
            <br />
            <Link to="/Benefit" className="texthover">
              Benefits
            </Link>
            <br />
            <h2 className="texthover mt-3 cursor-pointer">
              ISO 14001 Certified
            </h2>
            <br />
            <h2 className="texthover mt-3 cursor-pointer">
              ISO 45001 Certified
            </h2>
            <br />
            <a
              href="https://www.google.com/maps?q=Guru+Integrated+Services,+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              className="texthover"
            >
              Location
            </a>
            <br />
            <h2 className="texthover mt-3 cursor-pointer">Fast claim</h2>
          </div>
          <div className="pro">
            <h2 className="footersub mt-10">Services</h2>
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
            <Link to="/Motor" className="texthover">
              Motor Insurance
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
            <Link to="/travelins" className="texthover">
              Travel Insurance
            </Link>
            <br />
          </div>
          <div className="pro">
            <h2 className="footersub mt-10">Help & Contact</h2>
            <h2>Help Line</h2>
            <a href="tel:+9118001232434" className="hover:text-sky-500">1800 123 2434</a>
            <h2 className="flex items-center">Phone</h2>
            <a href="tel:+919176512434" className="hover:text-sky-500">9176512434</a>
            <h2>Watsapp</h2>
            <a href="https://wa.me/+919176512434" className="hover:text-sky-500">9176512434</a>
            <h2>E-Mail</h2>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=askinsuredot@gmail.com" className="hover:text-sky-500">askinsuredot@gmail.com</a>
<h2>Address : 193/24, Bharathi Colony, Asiad Colony, Anna Nagar West Extension, Chennai, Tamil Nadu 600101</h2>
          </div>
        </div>
      </div>
       <footer className="bg-gray-800 text-gray-300 py-3 text-center">
        &copy; {new Date().getFullYear()} InsureDot. All rights reserved.
      </footer>
    </div>
  );
};

export default Footer;
