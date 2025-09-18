import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header"; // adjust path if needed
 
import Home from "./main Pages/Home";
import Products from "./main Pages/InsuranceProducts";
import Who from "./main Pages/Who";
import Benefit from "./main Pages/Benefis";
import Contact from "./main Pages/Contact";
import LifeInsurance from "./productsattributes/Term Insurance/LifeInsurance";
import Nri from "./productsattributes/Term Insurance/Nri";
import Onecrore from "./productsattributes/Term Insurance/Onecrore";
import Women from "./productsattributes/Term Insurance/Women";
import Childplan from "./productsattributes/Investment plans/Childplan";
import Guaranteed from "./productsattributes/Investment plans/Guaranteed";
import MoneyBack from "./productsattributes/Investment plans/MoneyBack";
import PensionPlan from "./productsattributes/Investment plans/PensionPlan";
import Sip from "./productsattributes/Investment plans/Sip";
import FreeHome from "./productsattributes/Health Insurance/FreeHome";
import FamilyHealth from "./productsattributes/Health Insurance/FamilyHealth";
import MaternityInsurance from "./productsattributes/Health Insurance/MaternityInsurance";
import MedicalClaim from "./productsattributes/Health Insurance/MedicalClaim";
import BikeInsurance from "./productsattributes/Car Insurance/BikeInsurance";
import EbikeInsurance from "./productsattributes/Car Insurance/EbikeInsurance";
import MotorInsurance from "./productsattributes/Car Insurance/MotorInsurance";
import ThirdParty from "./productsattributes/Car Insurance/ThirdParty";
import CyberInsurance from "./productsattributes/Other Insurance/CyberInsurance";
import FireInsurance from "./productsattributes/Other Insurance/fireInsurance";
import HomeInsurance from "./productsattributes/Other Insurance/HomeInsurance";
import PetInsurance from "./productsattributes/Other Insurance/PetInsurance";
import Travelinsurance from "./productsattributes/Other Insurance/Travelinsurance";
import Footer from "./components/Footer"; 
import Productform from "./productsattributes/Productform";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Productform/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Who" element={<Who />} />
        <Route path="/Benefit" element={<Benefit />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/LifeInsurance" element={<LifeInsurance/>}/>
        <Route path="/Nri" element={<Nri/>}></Route>
        <Route path="/Onecrore" element={<Onecrore />}></Route>
        <Route path="/Women" element={<Women/>}></Route>   
        <Route path="/Childplan" element={<Childplan/>}></Route>   
        <Route path="/Guaranteed" element={<Guaranteed/>}></Route>   
        <Route path="/MoneyBack" element={<MoneyBack/>}></Route>   
        <Route path="/PensionPlan" element={<PensionPlan/>}></Route>   
        <Route path="/Sip" element={<Sip/>}></Route>    
        <Route path="/Free" element={<FreeHome/>}></Route>    
        <Route path="/familyhealth" element={<FamilyHealth/>}></Route>    
        <Route path="/Maternity" element={<MaternityInsurance/>}></Route>    
        <Route path="/medicalclaim" element={<MedicalClaim/>}></Route>    
        <Route path="/Motor" element={<MotorInsurance/>}></Route>    
        <Route path="/Bike" element={<BikeInsurance/>}></Route>    
        <Route path="/thirdparty" element={<ThirdParty/>}></Route>    
        <Route path="/ebike" element={<EbikeInsurance/>}></Route>    
        <Route path="/travelins" element={<Travelinsurance/>}></Route>    
        <Route path="/cyberins" element={<CyberInsurance/>}></Route>    
        <Route path="/fireins" element={<FireInsurance/>}></Route>    
        <Route path="/homeins" element={<HomeInsurance/>}></Route>    
        <Route path="/perins" element={<PetInsurance/>}></Route>    
      </Routes>
 <Footer/>
  </BrowserRouter>
 
  );
}

export default App;
