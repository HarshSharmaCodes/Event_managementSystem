import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import MaintainUser from "./pages/MaintainUser";
import MaintainVendor from "./pages/MaintainVendor";
import OrderStatus from "./pages/OrderStatus";
import ProductStatus from "./pages/ProductStatus";
import RequestItem from "./pages/RequestItem";
import UpdateStatus from "./pages/UpdateStatus";
import UserDashboard from "./pages/UserDashboard";
import UserSignup from "./pages/UserSignup";
import UserVendors from "./pages/UserVendors";
import VendorDashboard from "./pages/VendorDashboard";
import VendorProducts from "./pages/VendorProducts";
import VendorProductsUser from "./pages/VendorProductsUser";
import VendorSignup from "./pages/VendorSignup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin/maintain-user/user/signup" element={<UserSignup />} />
        <Route path="/user/request-item" element={<RequestItem />} />
        <Route path="/product-status" element={<ProductStatus />} />
        <Route path="/product-status/update" element={<UpdateStatus />} />
        <Route path="/user/vendors" element={<UserVendors />} />
        <Route path="/user/vendor-products" element={<VendorProductsUser />} />
        <Route path="/user/cart" element={<Cart />} />
        <Route path="/user/checkout" element={<Checkout />} />
        <Route path="/user/order-status" element={<OrderStatus />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/admin/maintain-vendor/vendor/signup" element={<VendorSignup />} />
        <Route path="/vendor/products" element={<VendorProducts />} />
        <Route path="/admin/maintain-user" element={<MaintainUser />} />
        <Route path="/admin/maintain-vendor" element={<MaintainVendor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
