import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const PaymentSuccess = () => {
  // ata recte router theke bebohar korsi
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get("session_id");
  const axiosSecure = useAxiosSecure();

  console.log(sessionId);

  useEffect(() => {
    if (sessionId) {
      axiosSecure
        .patch(`/payment-success?session_id=${sessionId}`)
        .then((res) => {
          console.log(res.data);
          setPaymentInfo({
            trensactionId: res.data.trensactionId,
            trackingId: res.data.trackingId,
          });
        });
    }
  }, [sessionId, axiosSecure]);

  return (
    <div className="card w-full mx-auto h-220 bg-black flex justify-center items-center space-y-2">
      <div className="text-white">
        <h2 className="text-3xl ">Payment Successful!</h2>
        <h2>Your TransactionId: {paymentInfo.trensactionId}</h2>
        <h2>Your Parcel Tracking id: {paymentInfo.trackingId}</h2>
      </div>
      <Link to={"/dashboard/my-parcels"}>
        <button className="bg-red-500 text-slate-900 px-4 py-2 rounded border-0 outline-none shadow-none focus:outline-none focus:ring-0">
          Back
        </button>
      </Link>
    </div>
  );
};

export default PaymentSuccess;
