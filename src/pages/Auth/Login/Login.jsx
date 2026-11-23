import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import UseAuth from "../../../hooks/UseAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signInUser, googleUser } = UseAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (data) => {
    console.log("form data ", data);
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGoogleSignIn = () => {
    googleUser()
      .then((result) => {
        console.log(result.user);
        navigate(location.state || "/");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="space-y-3">
      <h2 className="text-4xl font-bold">Welcome Back</h2>
      <p className="text-xl font-semibold">Login with ZapShift</p>
      <form onSubmit={handleSubmit(handleLogin)} className="space-y-2">
        <fieldset className="fieldset">
          {/* email  */}
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input w-full"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="bg-red-500">Email is required</p>
          )}
          {/* password  */}
          <label className="label">Password</label>
          <input
            type="password"
            {...register("password", { required: true, minLength: 6 })}
            className="input w-full"
            placeholder="Password"
          />
          {errors.password?.type === "required" && (
            <p className="bg-red-500">Password must be 6 chrachter</p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn bg-[#CAEB66] mt-4">Login</button>
        </fieldset>
      </form>

      <p className="text-sm space-x-2">
        <span> Create a new account?</span>
        <Link state={location.state} to={"/register"} className="text-red-500">
          Register
        </Link>
      </p>
      <div className="text-center mt-2">Or</div>
      <button onClick={handleGoogleSignIn} className="btn mt-2 w-full">
        <FcGoogle />
        Register with Google
      </button>
    </div>
  );
};

export default Login;
