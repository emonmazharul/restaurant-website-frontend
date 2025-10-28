import { createBrowserRouter } from "react-router-dom";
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
import App from "./App";
import { Home } from "lucide-react";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignUpPage />,
      },
    ],
  },
  // {
  //   path: "/login",
  //   element: (
  //     <>
  //       <Navigation />
  //       <LoginPage />
  //       <Footer />
  //     </>
  //   ),
  // },
  // {
  //   path: "/signup",
  //   element: (
  //     <>
  //       <Navigation />
  //       <SignUpPage />
  //       <Footer />
  //     </>
  //   ),
  // },
  // {
  //   path: "/profile",
  //   element: (
  //     <>
  //       <Navigation />
  //       <ProfilePage />
  //       <Footer />
  //     </>
  //   ),
  // },
  // {
  //   path: "/menu",
  //   element: (
  //     <>
  //       <Navigation />
  //       <MenuPage />
  //       <Footer />
  //     </>
  //   ),
  // },
  // {
  //   path: "/checkout",
  //   element: (
  //     <>
  //       <Navigation />
  //       <CheckoutPage />
  //       <Footer />
  //     </>
  //   ),
  // },
  // {
  //   path: "/dashboard",
  //   element : <Dashboard/>
  // },
  //   {
  //   path: "/dashboard/login",
  //   element : <AdminLoginPage/>
  // },
  // {
  //   path: "/order-success",
  //   element: <OrderSuccess />
  // },
  // {
  //   path: "/order-failed",
  //   element: <OrderFailed/>
  // },
]);
