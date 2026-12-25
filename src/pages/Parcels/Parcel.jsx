import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import UseAuth from "../../hooks/UseAuth";

const Parcel = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  // explore useMemo useCallback
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    console.log(data);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const mincharge = isSameDistrict ? 110 : 150;
        const extraweight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraweight * 40
          : extraweight * 40 + 40;

        cost = mincharge + extraCharge;
      }
    }
    console.log("cost", cost);
    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charge ${cost}$!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "I Agree!",
    }).then((result) => {
      if (result.isConfirmed)
        // save the info to the database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("after saving parcel", res.data);
          if (res.data.insertedId) {
            navigate("/dashboard/my-parcels");
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has created. Please Pay",
              showConfirmButton: false,
              timer: 2500,
            });
          }
        });
    });
  };
  return (
    <div className="bg-base-100 mt-10 mb-10 rounded-2xl">
      <div className="p-20 space-y-3">
        <h2 className="text-5xl font-bold">Send A Parcel</h2>
        <h2 className="text-2xl font-bold mt-15">Enter uor parcel details</h2>
        <div className="w-full border my-4"></div>
        <form onSubmit={handleSubmit(handleSendParcel)}>
          {/* Parcel type */}
          <div className="space-x-3 font-bold">
            <label className="label">
              <input
                type="radio"
                {...register("parcelType")}
                value="document"
                className="radio"
                defaultChecked
              />
              Ducument
            </label>
            <label className="label">
              <input
                type="radio"
                {...register("parcelType")}
                value="not-Document"
                className="radio"
                defaultChecked
              />
              Not-Document
            </label>
          </div>

          {/* parcel info: name wight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5">
            <fieldset className="fieldset">
              <label className="label text-lg font-bold">Parcel Name</label>
              <input
                type="text"
                {...register("parcelName")}
                className="input w-full"
                placeholder="Parcel Name"
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label text-lg font-bold">
                Parcel Weight (KG)
              </label>
              <input
                type="number"
                {...register("parcelWeight")}
                className="input w-full"
                placeholder="Parcel Weight (KG)"
              />
            </fieldset>
          </div>
          {/* tow colum */}
          <div className="w-full border my-4 mt-15"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* sender details */}
            <div>
              <h2 className="text-xl font-bold mt-10">Sender Details</h2>
              <div className="mt-2">
                <fieldset className="fieldset space-y-3">
                  {/* Sender Name */}
                  <div>
                    <label className="label text-base font-bold">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      {...register("senderName")}
                      className="input w-full"
                      placeholder="Sender Name"
                    />
                  </div>
                  {/* Sender Email  */}
                  <div>
                    <label className="label text-base font-bold">
                      Sender Email
                    </label>
                    <input
                      type="email"
                      {...register("senderEmail")}
                      defaultValue={user?.email}
                      className="input w-full"
                      placeholder="Sender Email"
                    />
                  </div>
                  {/* Sender Address */}
                  <div>
                    <label className="label text-base font-bold">
                      Sender Address
                    </label>
                    <input
                      type="text"
                      {...register("senderAddress")}
                      className="input w-full"
                      placeholder="Address"
                    />
                  </div>
                  {/* Sender Phone */}
                  <div>
                    <label className="label text-base font-bold">
                      Sender Phone No
                    </label>
                    <input
                      type="text"
                      {...register("senderPhone")}
                      className="input w-full"
                      placeholder="Sender Phone No"
                    />
                  </div>
                  {/* Sender region */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Sender Region</legend>
                    <select
                      {...register("senderRegion")}
                      defaultValue="Pick a region"
                      className="select w-full"
                    >
                      <option disabled={true}>Pick a region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  {/* Sender District */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Sender District</legend>
                    <select
                      {...register("senderDistrict")}
                      defaultValue="Pick a district"
                      className="select w-full"
                    >
                      <option disabled={true}>Pick a District</option>
                      {districtsByRegion(senderRegion).map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>

                  {/* Sender pickup instruction */}
                  <div>
                    <label className="label text-base font-bold">
                      Pickup Instruction
                    </label>
                    <input
                      type="text"
                      {...register("pickupInstruction")}
                      className="input w-full h-30"
                      placeholder="Pickup Instruction"
                    />
                  </div>
                </fieldset>
              </div>
            </div>
            {/* receiver Details  */}
            <div>
              <h2 className="text-xl font-bold mt-10">Receiver Details</h2>
              <div className="mt-2">
                <fieldset className="fieldset space-y-3">
                  {/* Receiver Name */}
                  <div>
                    <label className="label text-base font-bold">
                      Receiver Name
                    </label>
                    <input
                      type="text"
                      {...register("receiverName")}
                      className="input w-full"
                      placeholder="Receiver Name"
                    />
                  </div>
                  {/* Receiver Email  */}
                  <div>
                    <label className="label text-base font-bold">
                      Receiver Email
                    </label>
                    <input
                      type="email"
                      {...register("receiverEmail")}
                      className="input w-full"
                      placeholder="Receiver Email"
                    />
                  </div>
                  {/* Receiver Address */}
                  <div>
                    <label className="label text-base font-bold">
                      Receiver Address
                    </label>
                    <input
                      type="text"
                      {...register("receiveraddress")}
                      className="input w-full"
                      placeholder="Receiver Address"
                    />
                  </div>
                  {/* Receiver phone */}
                  <div>
                    <label className="label text-base font-bold">
                      Receiver Phone No
                    </label>
                    <input
                      type="text"
                      {...register("receiverPhone")}
                      className="input w-full"
                      placeholder="Receiver Phone No"
                    />
                  </div>
                  {/* District region */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">
                      Receiver District
                    </legend>
                    <select
                      {...register("receiverRegion")}
                      defaultValue="Pick a region"
                      className="select w-full"
                    >
                      <option disabled={true}>Pick a region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  {/* Sender District */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">
                      Receiver District
                    </legend>
                    <select
                      {...register("receiverDistrict")}
                      defaultValue="Pick a district"
                      className="select w-full"
                    >
                      <option disabled={true}>Pick a District</option>
                      {districtsByRegion(receiverRegion).map((d, i) => (
                        <option key={i} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  {/*  Receiver pickup instruction */}
                  <div>
                    <label className="label text-base font-bold">
                      Delivery Instruction
                    </label>
                    <input
                      type="text"
                      {...register("deliveryInstruction")}
                      className="input w-full h-30"
                      placeholder="Delivery Instruction"
                    />
                  </div>
                </fieldset>
              </div>
            </div>
          </div>
          <h2 className="text-xl font-semibold mt-5 mb-5">
            *PickUp Time 4pm-7pm Approx.
          </h2>
          <input
            type="submit"
            className="btn btn-primary text-white mt-5"
            value="Proceed to Confirm Booking"
          />
        </form>
      </div>
    </div>
  );
};

export default Parcel;
