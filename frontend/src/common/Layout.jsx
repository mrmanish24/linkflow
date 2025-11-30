
import { Outlet } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner";
import { Navbar1 } from "./NavBar";


const Layout = () => {
  return (
    <div className="bg-background relative">
      {/* <ToastContainer position="top-right" /> */}
      <Toaster position="top-right" />
      <Navbar1/>
      <Outlet />
    </div>
  );
}
export default Layout;