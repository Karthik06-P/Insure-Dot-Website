// Productform.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Productform = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // you can change to "smooth" if you want smooth scroll
    });
  }, [pathname]);

  return null;
};

export default Productform;
