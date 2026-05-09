import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/auth/Home"
import Login from "./pages/auth/login"
import Register from "./pages/auth/Register"
import ForgotPassword from "./pages/auth/forgotPass"
import ResetPassword from "./pages/auth/reset"
import PasswordChanged from "./pages/auth/changed"
import VerificationSent from "./pages/auth/Succes"
import Specialmenu from "./pages/dashboard/Parfums"
import DashboardLayout from "./Layouts/DashboardLayout"
import Orders from "./pages/dashboard/Order"
import PendingOrders from "./pages/dashboard/PendingOrder"
import Parfums from "./pages/dashboard/Parfums"
import PlaceOrder from "./pages/dashboard/PlaceOrder"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/password-changed" element={<PasswordChanged />} />
        <Route path="/verification-sent" element={<VerificationSent />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Specialmenu />} />
          <Route path="parfums" element={<Parfums />} />
          <Route path="orders" element={<Orders />} />
          <Route path="pending-orders" element={<PendingOrders />} />

          <Route path="place-order" element={<PlaceOrder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
