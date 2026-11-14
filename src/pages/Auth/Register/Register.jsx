import { Link } from "react-router";
import image from "../../../assets/image-upload-icon.png";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleRegistration = (data) => {
    console.log(data);
  };
  return (
    <div className="space-y-3">
      <h2 className="text-4xl font-bold">Create an Account</h2>
      <p className="text-xl font-semibold">Register woth ZapShift</p>
      <img src={image} alt="" />
      <form onSubmit={handleSubmit(handleRegistration)} className="space-y-2">
        <fieldset className="fieldset">
          {/* name  */}
          <label className="label">Name</label>
          <input
            type="name"
            {...register("name", { required: true })}
            className="input w-full"
            placeholder="Name"
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is requerd.</p>
          )}
          {/* email  */}
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input w-full"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required.</p>
          )}
          {/* password  */}
          <label className="label">Password</label>
          <input
            type="password"
            {...register("password", {
              required: true,
              minLength: 6,
              pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
            })}
            className="input w-full"
            placeholder="Password"
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required.</p>
          )}
          {errors.password?.type === "minlength" && (
            <p className="text-red-500">Password has been in 8 chracter</p>
          )}
          {errors.password?.type === "pattern" && (
            <p className="text-red-500">
              Password must have at least one uppercase, at least lowercase, at
              least one number, and at least one special characters.
            </p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn bg-[#CAEB66] mt-4">Login</button>
        </fieldset>

        <p className="text-sm">
          Allready have an account,{" "}
          <Link to={"/login"} className="text-red-500">
            Register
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

export default Register;
