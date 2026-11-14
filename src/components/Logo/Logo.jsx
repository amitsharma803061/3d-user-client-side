import { Link } from "react-router";
import logo from "../../assets/logo.png";

const Logo = () => {
  return (
    <Link>
      <div className="flex items-end">
        <img src={logo} alt="" className="w-11" />
        <h2 className="text-3xl font-bold -ms-3">ZapShift</h2>
      </div>
    </Link>
  );
};

export default Logo;
