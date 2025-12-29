import { BrowserRouter, Routes, Route } from "react-router-dom";

import ClinicDetails from "./pages/ClinicDetails";
import ClinicServices from "./pages/ClinicServices";
import PaymentPage from "./pages/PaymentPage";
import AppointmentSuccess from "./pages/AppointmentSuccess";
import HomePage from "./pages/Homepage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/clinic" element={<ClinicDetails />} />
        <Route path="/services" element={<ClinicServices />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/appointment" element={<AppointmentSuccess />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
