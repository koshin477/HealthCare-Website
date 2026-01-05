import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import ClinicDetails from "./pages/ClinicDetails";
import ClinicServices from "./pages/ClinicServices";
import PaymentPage from "./pages/PaymentPage";
import AppointmentSuccess from "./pages/AppointmentSuccess";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import FloatingWhatsApp from "./components/FloatingWhatsApp"; // ✅ ADD

const Layout = ({ children }) => {
  const location = useLocation();
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
      {!hideLayout && <FloatingWhatsApp />} 
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/clinic" element={<ClinicDetails />} />
          <Route path="/services" element={<ClinicServices />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/appointment" element={<AppointmentSuccess />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
