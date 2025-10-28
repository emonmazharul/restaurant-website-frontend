import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/home";
import LoginPage from "./pages/login";
import SignUpPage from "./pages/signup";
import ProfilePage from "./pages/profile";
import CheckoutPage from "./pages/checkout ";
import MenuPage from "./pages/menu";
import { Navigation } from "./my_components/navbar/navigation";
import { Footer } from "./my_components/footer/footer";
import Dashboard from "./pages/dashboard";
import AdminLoginPage from "./pages/adminLogin";
import { NotFoundPage } from "./my_components/404/notFound";
import OrderSuccess from "./pages/orderSuccess";
import OrderFailed from "./pages/orderFailed";

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/login" element={<AdminLoginPage />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-failed" element={<OrderFailed />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
