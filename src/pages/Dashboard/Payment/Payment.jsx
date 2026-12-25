import { useParams } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const Payment = () => {
  const { parcelId } = useParams();
  const axiosSecure = useAxiosSecure();

  const { isLoading, data: parcel } = useQuery({
    queryKey: ["parcels", parcelId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      console.log("parcel response:", res.data);
      return res.data;
    },
  });

  const handlePayment = async () => {
    const paymentInfo = {
      cost: parcel.cost,
      parcelId: parcel._id,
      senderEmail: parcel.senderEmail,
      parcelName: parcel.parcelName,
    };

    const res = await axiosSecure.post("/create-checkout-session", paymentInfo);
    console.log(res.data);

    window.location.href = res.data.url;
  };

  if (isLoading) {
    return (
      <div>
        <span className="loading loading-infinity loading-xl"></span>
      </div>
    );
  }
  return (
    <div className="card w-100 h-50 bg-base-300 mt-4 ml-5 space-y-2 ">
      <h2 className="text-2xl font-bold text-center mt-6">Please Payment</h2>
      <h2 className="ml-5">
        <span className="font-bold">Parcels Name:</span>
        <span className="font-semibold text-red-500 ml-2">
          {parcel?.parcelName}
        </span>
      </h2>
      <h2 className="ml-5">
        <span className="font-bold">Parcels Cost:</span>
        <span className="font-semibold text-red-500 ml-2">{parcel?.cost}$</span>
      </h2>
      <button
        onClick={handlePayment}
        className="btn btn-primary w-30 ml-35 mt-2"
      >
        Pay
      </button>
    </div>
  );
};

export default Payment;
