import { Link } from "react-router";

const PaymentCancelled = () => {
  return (
    <div className="card w-full mx-auto h-220 bg-black flex justify-center items-center space-y-3">
      <h2 className="text-3xl text-white font-bold text-center">
        Payment is Cancelled! <br /> Please try again
      </h2>
      <Link to={"/dashboard/my-parcels"}>
        {" "}
        <button className="bg-red-500 text-slate-900 text-white font-bold px-4 py-2 rounded border-0 outline-none shadow-none focus:outline-none focus:ring-0">
          Try again
        </button>
      </Link>
    </div>
  );
};

export default PaymentCancelled;
