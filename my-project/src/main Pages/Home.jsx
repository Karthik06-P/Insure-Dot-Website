import React, { useState, useEffect } from "react";
import {
  MdOutlineArrowBackIos,
  MdOutlineArrowForwardIos,
} from "react-icons/md";
import { BrowserRouter as Br, Link, Route, Routes } from "react-router-dom";
// Importing images
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import lifeinsurance from "../assets/home page icons/life insurance.png";
import carins from "../assets/home page icons/car.png";
import childins from "../assets/home page icons/child insurance.png";
import claimins from "../assets/home page icons/claim.png";
import cyberins from "../assets/home page icons/cyber-insurance.png";
import ebikeins from "../assets/home page icons/e-bike.png";
import familyins from "../assets/home page icons/family insurance.png";
import freevis from "../assets/home page icons/free.png";
import guranteereturn from "../assets/home page icons/gurantee return plans.png";
import healthins from "../assets/home page icons/health-insurance.png";
import homeins from "../assets/home page icons/home insurance.png";
import metarnity from "../assets/home page icons/metarnity.png";
import moneyback from "../assets/home page icons/money back policy.png";
import motorcycle from "../assets/home page icons/motorcycle.png";
import sip from "../assets/home page icons/phone.png";
import retairment from "../assets/home page icons/retirement.png";
import thirdparty from "../assets/home page icons/third-party.png";
import travelins from "../assets/home page icons/travel.png";
import womenins from "../assets/home page icons/women insurance.png";
import pinkbackground from "../assets/home page icons/pink.png"
 import { FaShieldAlt } from "react-icons/fa";
 import { IoIosDocument } from "react-icons/io";
 import { FaRocket } from "react-icons/fa";
 import { TiWorld } from "react-icons/ti";
 import { TiMessageTyping } from "react-icons/ti";
 import safehandone from "../assets/home page icons/safe-hand-img1.svg";
 import safehandtwo from "../assets/home page icons/safe-hand-img2.svg";
 import safehandthree from "../assets/home page icons/safe-hand-img3.svg";
let variousinsurance = [
  {
    head: "life saver",
    img:lifeinsurance,
    foot: "life insurance",
    pagelink:"/LifeInsurance",
  },
  {
    head: "upto 87% discount",
    img: carins,
    foot: "car insurance",
    pagelink:"/thirdparty"
  },
  {
    head: "future secure",
    img:childins,
    foot: "child insurance",
    pagelink:"/Childplan",
  },
  {
    head: "upto 98% discount",
    img:claimins,
    foot: "medical claim insurance",
    pagelink:"/medicalclaim"
  },
  {
    head: "Hack shield",
    img:cyberins,
    foot: "cyber insurance",
    pagelink:"/cyberins"
  },
  {
    head: "Smart Cover",
    img:ebikeins,
    foot: "E-Bike Insurance",
    pagelink:"/ebike"
  },
  { head: "life secure", img: familyins , foot: "family insurance",pagelink:"/familyhealth" },
  { head: "Free visit", img:  freevis , foot: "Free home visit",pagelink:"/Free" },
  {
    head: "upto 60% discount",
    img:  guranteereturn ,
    foot: "guaranteed return plan",
    pagelink:"/Guaranteed"
  },
  { head: "upto 73% discount", img:  healthins , foot: "health insurance",pagelink:"/Nri" },
  { head: "House Protect", img: homeins , foot: "home insurance",pagelink:"/homeins" },
  { head: "Safe Birth", img: metarnity , foot: "metarnity insurance",pagelink:"/Maternity" },
  { head: "Wealth Return", img: moneyback , foot: "money back policy",pagelink:"/MoneyBack" },
  { head: "upto 82% discount", img:  motorcycle , foot: "motor insurance",pagelink:"/Motor" },
  { head: "Invest smart", img:  sip , foot: "SIP",pagelink:"/Sip" },
  { head: "Retire Smart", img:  retairment , foot: "pension plan",pagelink:"/PensionPlan" },
  {
    head: "upto 89% discount",
    img: thirdparty,
    foot: "third party insurance",
    pagelink:"/thirdparty"
  },
  { head: "trip shield", img:  travelins , foot: "travel insurance",pagelink:"/travelins" },
  { head: "secure her", img:  womenins , foot: "women insurance",pagelink:"/Women" },
];
const Home = () => {
  const images = [img1, img2, img3, img4];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // ✅ Auto slide with cleanup
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000); // change slide every 2 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, [current]); // depend on `current`

const [insurancetype,setinsurancetype]=useState(true);

  const testimonials = [
    {
      text: "I don’t have a speck of doubt when I say that you win the title of ‘The best Insurance Company’ from me",
      name: "Hirdesh",
      place: "chennai",
    },
    {
      text: "Thanks a ton for your support. It gives me great confidence in your capabilities and strengths.",
      name: "Sathish",
      place: "coimbatore",
    },
    {
      text: "Thank you for the NCB Reserving letter. Deeply appreciate the quick turnaround. Keep it up!",
      name: "Ravi Sharma",
      place: "Mumbai",
    },
    {
      text: "The claim process was smooth and hassle-free. I’m impressed with the quick service.",
      name: "keerthi",
      place: "Hyderabad",
    },
    {
      text: "Professional, reliable, and truly the best insurance company I’ve worked with.",
      name: "Anita Mehra",
      place: "Bangalore",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const rnextSlide = () => {
    setDirection("next");
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const rprevSlide = () => {
    setDirection("prev");
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(rnextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  // Get 3 visible
  const getVisibleTestimonials = () => {
    const prev = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const next = (currentIndex + 1) % testimonials.length;
    return [testimonials[prev], testimonials[currentIndex], testimonials[next]];
  };

  const visible = getVisibleTestimonials();
  return (

    <div className="capitalize">
      <div className="w-full relative font-body">
        <div className="relative w-full  mx-auto overflow-hidden shadow-sm rounded-none mt-0 md:w-10/12 md:mt-5 md:rounded-2xl md:shadow-xl md:shadow-gray-400 ">
          {/* Images */}
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`slide-${index}`}
                className="w-full flex-shrink-0 object-cover"
              />
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  current === index ? "bg-white" : "bg-gray-400"
                }`}
                onClick={() => setCurrent(index)}
              ></div>
            ))}
          </div>
        </div>

        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 md:left-7"
        >
          <MdOutlineArrowBackIos size={20} />
        </button>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 md:right-7"
        >
          <MdOutlineArrowForwardIos size={20} />
        </button>
      </div>

      {/* types of insurance we offered */}

      <div className="mt-16">
        <center>
          <h3 className="text-3xl font-head text-blue-800 font-semibold">
            Types of Insurance we offered
          </h3>
        </center>

        <div className="grid grid-cols-2 mx-5 mt-3 md:grid-cols-7 md:mx-10">
         
          {variousinsurance.map((vi,index)=>(
       <Link to={vi.pagelink} key={index}>
        
       <div className={`ml-4 mt-8 ${insurancetype&&index>=8?"hidden":"block"} md:block` } >
        
            <div className=" bg-sky-200 rounded-lg">
              <p className="text-center bg-green-400 text-gray-700 rounded-t-lg">
                {vi.head}
                              </p>
              <center>
                <img className="w-14 py-4" src={vi.img} alt="" />
              </center>
            </div>
            <center>
              <h2>{vi.foot}</h2>
            </center>
          </div></Link>
          ))}
     
        </div>
           <center>
          <div className="md:hidden mt-8">
            <button className="bg-sky-400 p-5 py-3 rounded-lg font-semibold" onClick={()=>{setinsurancetype(!insurancetype)}}>{insurancetype?"Show More":"Show Less"}</button>
          </div>

        </center>
      </div>
 <div
  style={{
    position: "relative",
    width: "100%",
    marginTop: "30px",
    backgroundImage: `url(${pinkbackground})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    marginBottom:"50px"
  }}
>

  {/* Overlay for background opacity */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
     
    }}
  ></div>

 <div style={{ position: "relative", zIndex: 1, color: "black", padding: "20px" }}>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    
    {/* LEFT SIDE HEADING */}
    <div className="flex items-center justify-center lg:justify-start ">
      <h3 className="text-2xl sm:text-3xl lg:text-4xl text-sky-950 lg:m-28 text-center lg:text-left">
        What Makes <br />
        <span className="font-semibold">InsureDot</span> one of{" "}
        <span className="font-semibold">
          <br />India's most favorite places
        </span>{" "}
        to <span className="font-semibold">buy insurance?</span>
      </h3>
    </div>

    {/* RIGHT SIDE BOXES */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      
      {/* Box 1 */}
      <div className="bg-white w-full shadow-lg shadow-gray-500 p-5 text-blue-600 border-l-4 border-blue-600">
        <FaShieldAlt size={30} />
        <h1 className="font-head text-lg sm:text-xl font-semibold mt-2">Personalized Coverage</h1>
        <p className="mt-2 text-gray-700">
          Tailor-made plans designed to match your unique needs and lifestyle.
        </p>
      </div>

      {/* Box 2 */}
      <div className="bg-white w-full shadow-lg shadow-gray-500 p-5 text-sky-400 border-l-4 border-sky-400 md:mt-3">
        <IoIosDocument size={30} />
        <h1 className="font-head text-lg sm:text-xl font-semibold mt-2">Affordable & Transparent</h1>
        <p className="mt-2 text-gray-700">
          Clear policies with no hidden charges, ensuring complete trust.
        </p>
      </div>

      {/* Box 3 */}
      <div className="bg-white w-full shadow-lg shadow-gray-500 p-5 text-green-500 border-l-4 border-green-500">
        <FaRocket size={30} />
        <h1 className="font-head text-lg sm:text-xl font-semibold mt-2">Fast Claims Settlement</h1>
        <p className="mt-2 text-gray-700">
          Hassle-free, quick, and reliable claim support when you need it most.
        </p>
      </div>

      {/* Box 4 */}
      <div className="bg-white w-full shadow-lg shadow-gray-500 p-5 border-l-4 border-yellow-300">
        <FaShieldAlt size={30} className="text-yellow-300" />
        <h1 className="font-head text-lg sm:text-xl text-yellow-300 font-semibold mt-2">24/7 Customer Support</h1>
        <p className="mt-2 text-gray-700">
          Always available to guide and assist you, anytime, anywhere.
        </p>
      </div>
    </div>
  </div>
</div>
</div>
<div className="bg-gray-100 py-12">
  {/* Heading */}
  <h2 className="text-center text-2xl font-head md:text-3xl font-semibold mb-12 text-blue-800">
    Why Insure Dot
  </h2>

  {/* Hexagon Boxes */}
  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-10 justify-items-center">
    {/* Box 1 */}
    <div
      className="relative w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center bg-white shadow-md"
      style={{
        clipPath:
          "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      }}
    >
      <div className="text-4xl text-orange-500 mb-2">💰</div>
      <h3 className="text-center text-gray-700 font-semibold text-sm">
        Quick Claim <br /> Process
      </h3>
    </div>

    {/* Box 2 */}
    <div
      className="relative w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center bg-white shadow-md md:mt-36"
      style={{
        clipPath:
          "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      }}
    >
      <div className="text-4xl text-blue-500 mb-2"><TiWorld/></div>
      <h3 className="text-center text-gray-700 font-semibold text-sm">
        PAN India <br /> Presence
      </h3>
    </div>

    {/* Box 3 */}
    <div
      className="relative w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center bg-white shadow-md"
      style={{
        clipPath:
          "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      }}
    >
      <div className="text-4xl text-indigo-500 mb-2"><TiMessageTyping/></div>
      <h3 className="text-center text-gray-700 font-semibold text-sm">
        customer first <br /> approach
      </h3>
    </div>
 
 
    {/* Box 4 */}
    <div
      className="relative w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center bg-white shadow-md md:mt-36"
      style={{
        clipPath:
          "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      }}
    >
      <div className="text-4xl text-indigo-500 mb-2">📞</div>
      <h3 className="text-center text-gray-700 font-semibold text-sm">
       24/7 Assistance
      </h3>
    </div>

    
    {/* Box 5 */}
    <div
      className="relative w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center bg-white shadow-md"
      style={{
        clipPath:
          "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      }}
    >
      <div className="text-4xl text-indigo-500 mb-2">🤝</div>
      <h3 className="text-center text-gray-700 font-semibold text-sm">
        We Keep Our <br /> Promise
      </h3>
    </div>
</div>
</div>
<div>
  <center><h2 className="text-center text-2xl font-head py-4 md:text-3xl font-semibold  text-blue-800 ">You Can Always Trust Us</h2></center>
<div className="grid grid-cols-1 py-12 md:grid-cols-[40%_60%]">
  <div className="flex justify-center md:justify-end">
<img  src={safehandone} alt="" />
  </div>
  <div className="flex items-center">
  <div className="mx-10 md:mx-20">
    <h2 className="font-semibold text-2xl text-green-500">Never too far away from you!</h2><br />
    <p className="text-xl text-gray-700">You will never find it difficult to get in touch with us. With PAN India presence, we are always ready to help you, guide you, and provide reliable insurance solutions.</p>
  </div>
  </div>
</div></div>


<div>
<div className="grid grid-cols-1 bg-gray-50 py-10 md:grid-cols-[60%_40%]">
  <div className="flex items-center">
  <div className="mx-10 md:mx-20">
    <h2 className="font-semibold text-2xl text-green-500">We have got you covered</h2><br />
    <p className="text-xl text-gray-700">Whatever your insurance requirement may be, we have got a perfect policy for you. Knowledgeable staff, benchmark products, quick claim settlement, and many more such factors are the drivers that are bound to make your experience with us pleasurable.</p>
  </div>
  </div>
   <div className="flex justify-center md:justify-start">
<img  src={safehandtwo} alt="" />
  </div>
</div></div>

<div className="grid grid-cols-1 py-12 md:grid-cols-[40%_60%]">
  <div className="flex justify-center md:justify-end">
<img  src={safehandthree} alt="" />
  </div>
  <div className="flex items-center">
  <div className="mx-10 md:mx-20">
    <h2 className="font-semibold text-2xl text-green-500">We Hear you!</h2><br />
    <p className="text-xl text-gray-700">We understand that you may need us at any hour. And for that we’re completely prepared. At our 24*7 operational call centre, our customer support executives are always geared up to provide solutions to all your queries and make your journey smooth.</p>
  </div>
  </div>
</div>

{/* customer reviews */}
  <center><h2 className="text-center text-2xl font-head py-4 md:text-3xl font-semibold  text-blue-800 ">Our customers are our family <br /> let's here it from them!</h2></center>
<div className="flex items-center justify-center py-10 relative w-full overflow-hidden bg-gray-50">
      {/* Left Arrow */}
      <button
        onClick={rprevSlide}
        className="absolute left-4 md:left-10 bg-blue-100 rounded-full p-2 shadow-md z-10"
      >
        <MdOutlineArrowBackIos className="text-blue-900 text-2xl md:text-3xl" />
      </button>

      {/* Cards Wrapper with animation */}
      
      <div
        className={`flex gap-4 md:gap-6 transform transition-transform duration-700 ease-in-out ${
          direction === "next" ? "-translate-x-4" : "translate-x-4"
        }`}
      >
        {visible.map((item, index) => (
          <div
            key={index}
            className={`w-64 md:w-80 text-center p-4 md:p-6 rounded-3xl shadow-lg transition-all duration-500 ${
              index === 1
                ? "bg-green-500 text-white scale-105"
                : "bg-white text-gray-700"
            }`}
          >
            <p className="mb-4 text-sm md:text-base">{item.text}</p>
            <h3
              className={`font-bold text-base md:text-lg ${
                index === 1 ? "text-white" : "text-gray-800"
              }`}
            >
              {item.name}
            </h3>
            <span className="text-xs md:text-sm">{item.place}</span>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={rnextSlide}
        className="absolute right-4 md:right-10 bg-blue-100 rounded-full p-2 shadow-md z-10"
      >
        <MdOutlineArrowForwardIos className="text-blue-900 text-2xl md:text-3xl" />
      </button>
    </div>
    </div>
  );
};
export default Home;
