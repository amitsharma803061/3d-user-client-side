import { Link, useLocation, useNavigate } from "react-router";
import image from "../../../assets/image-upload-icon.png";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import UseAuth from "../../../hooks/UseAuth";
import axios from "axios";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [show, setShow] = useState(false);
  const { registerUser, googleUser, updateUserProfile } = UseAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleRegistration = (data) => {
    console.log("After register", data.photo[0]);
    const profileImg = data.photo[0];

    registerUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        //1. store the image and get the photo url
        const formData = new FormData();
        formData.append("image", profileImg);
        // 2. send the to store
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;

        axios.post(image_API_URL, formData).then((res) => {
          console.log("after image upload", res.data.data.url);

          // update your prpfile
          const userProfile = {
            displayName: data.name,
            photoURL: res.data.data.url,
          };

          updateUserProfile(userProfile)
            .then(() => {
              console.log("user profile update done.");
              navigate(location.state || "/");
            })
            .catch((error) => {
              console.log(error);
            });
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGoogleSign = () => {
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
          {/* Photo  */}
          <label className="label">Photo URL</label>
          <input
            type="file"
            {...register("photo", { required: true })}
            className="file-input w-full"
            placeholder="Your Photo"
          />
          {errors.photo?.type === "required" && (
            <p className="text-red-500">Photo is requerd.</p>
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
          <div className="relative">
            <label className="label">Password</label>
            <input
              type={show ? "text" : "password"}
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
                Password must have at least one uppercase, at least lowercase,
                at least one number, and at least one special characters.
              </p>
            )}
            <span
              onClick={() => setShow(!show)}
              className="absolute right-[12px] top-[28px] cursor-pointer z-50"
            >
              {show ? (
                <FaEye className="text-lg" />
              ) : (
                <FaEyeSlash className="text-lg" />
              )}
            </span>
          </div>
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn bg-[#CAEB66] mt-4">Register</button>
        </fieldset>
      </form>

      <p className="text-sm space-x-2">
        <span> Allready have an account?</span>{" "}
        <Link state={location.state} to={"/login"} className="text-red-500">
          Login
        </Link>
      </p>
      <div className="text-center mt-2">Or</div>
      <button onClick={handleGoogleSign} className="btn mt-2 w-full">
        <FcGoogle />
        Register with Google
      </button>
    </div>
  );
};

export default Register;
