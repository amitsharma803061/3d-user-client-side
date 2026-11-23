import { Outlet } from "react-router";
import Logo from "../components/Logo/Logo";
import authImage from "../assets/authImage.png";
const AuthLayouts = () => {
  return (
    <div className="w-full mx-auto">
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-10">
          <div className="">
            <Logo></Logo>
          </div>
          <div className="w-7/12 mx-auto mt-20 p-5">
            <Outlet></Outlet>
          </div>
        </div>
        <div className="flex-1 w-full mx-auto min-h-screen bg-[#FAFDF0] p-10">
          <div className="flex justify-center items-center mt-50">
            <img src={authImage} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayouts;
