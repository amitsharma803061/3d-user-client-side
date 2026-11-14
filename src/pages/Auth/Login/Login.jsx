import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

const Login = () => {
  return (
    <div className="space-y-3">
      <h2 className="text-4xl font-bold">Welcome Back</h2>
      <p className="text-xl font-semibold">Login with ZapShift</p>
      <form className="space-y-2">
        <fieldset className="fieldset">
          {/* email  */}
          <label className="label">Email</label>
          <input type="email" className="input w-full" placeholder="Email" />
          {/* password  */}
          <label className="label">Password</label>
          <input
            type="password"
            className="input w-full"
            placeholder="Password"
          />
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn bg-[#CAEB66] mt-4">Login</button>
        </fieldset>

        <p className="text-sm">
          Create a new account,
          <Link to={"/register"} className="text-red-500">
            register
          </Link>
        </p>

        <button className="btn mt-2 w-full">
          <FcGoogle />
          Register with Google
        </button>
      </form>
    </div>
  );
};

export default Login;
