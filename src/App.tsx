import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/auth/login"
import Register from "./pages/auth/Register"
import ForgotPassword from "./pages/auth/forgotPass"
import ResetPassword from "./pages/auth/reset"
import PasswordChanged from "./pages/auth/changed"
import VerificationSent from "./pages/auth/Succes"
import Specialmenu from "./pages/dashboard/Parfums"
import DashboardLayout from "./Layouts/DashboardLayout"

import PendingOrders from "./pages/dashboard/PendingOrder"
import Parfums from "./pages/dashboard/Parfums"
import PlaceOrder from "./pages/dashboard/PlaceOrder"
import OrderSuccess from "./pages/dashboard/OrderSuccess"
import Invoice from "./pages/dashboard/Invoice"
import Statistics from "./pages/dashboard/Statistiques"
import Commandes from "./pages/dashboard/Commandes"
import Products from "./pages/dashboard/Product"
import AddProduct from "./pages/dashboard/AddProduct"
import Clients from "./pages/dashboard/Clients"
import AddClient from "./pages/dashboard/EditClients"
import EditClient from "./pages/dashboard/EditClients"
import Settings from "./pages/dashboard/Setting"
import EmployerManagement from "./pages/dashboard/EmployerManagement"
import Opening from "./pages/dashboard/Opening"
import LoginPass from "./pages/dashboard/LoginPass"
import AuthLayout from "./Layouts/AuthLayout"
import { Toaster } from "sonner";
import Home from "./Layouts/HomeLayout"
export default function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-center" richColors />
      <Routes>
        {/* Layout principal */}
      
      
           <Route path="/" element={<Home />} />
          

           {/* AUTH */}
       <Route path="/" element={<AuthLayout/>}>
         <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/password-changed" element={<PasswordChanged />} />
        <Route path="/verification-sent" element={<VerificationSent />} />
       </Route>
        {/* DASHBOARD */}
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Specialmenu />} />
          <Route path="parfums" element={<Parfums />} />
          <Route path="pending-orders" element={<PendingOrders />} />
          <Route path="place-order" element={<PlaceOrder />} />
          <Route path="invoice" element={<Invoice />} />
          <Route path="/dashboard/statistics" element={<Statistics />} />
          <Route path="/dashboard/commandes" element={<Commandes />} />
          <Route path="/dashboard/products" element={<Products />} />
          <Route path="/dashboard/add-product" element={<AddProduct />}/>
          <Route path="/dashboard/order-success"element={<OrderSuccess />}/>
          <Route path="/dashboard/clients" element={<Clients />} />
          <Route path="/dashboard/edit-client" element={<EditClient />} />
          <Route path="/dashboard/add-client" element={<AddClient />} />
          <Route path="/dashboard/settings" element={<Settings />} />
          <Route path="/dashboard/employers" element={<EmployerManagement />} />
          <Route path="/dashboard/opening" element={<Opening />} />
          <Route path="/dashboard/LoginPass" element={<LoginPass />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
