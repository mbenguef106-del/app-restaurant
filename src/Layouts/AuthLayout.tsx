import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="flex items-center justify-center  bg-gray-100">
      <div className="w-1/2 h-full">
        <img
          src="images/photo.png"
          alt=""
          className="w-full   "/>
        
      </div>
      <div className="w-1/2 h-full">
        <Outlet />
      </div>
    </div>
  );
}